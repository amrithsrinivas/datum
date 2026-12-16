"""Portable artifact and mutation checks. Executes in memory."""
import copy
import hashlib
import re
import struct
import unittest

from PIL import Image, ImageChops, ImageStat
from jsonschema import ValidationError
from build import ROOT, MODES, SOURCES, read, compile_outputs, resolve, unique


class Release(unittest.TestCase):
    def setUp(self):
        self.source = {k:read('tokens/'+k+'.json') for k in SOURCES}

    def test_legacy(self):
        original=read('tokens.json')
        resolved=read('tokens/resolved.json')
        for mode in MODES:
            self.assertEqual(original['theme'][mode],resolved[mode]['theme'])
            for key in ['size','colors']:
                self.assertEqual(original[key],resolved[mode]['primitives'][key])
        self.assertEqual(read('components.json')['key']['materials']['primary'],'signal')

    def test_appearance(self):
        policy=self.source['environment']['appearance']
        self.assertEqual(policy,dict(default='steel',followSystem=False,persistPreference=True,allowSwitching=True))
        self.assertEqual(read('tokens.json')['appearance'],policy)
        resolved=read('tokens/resolved.json')
        self.assertEqual(resolved['appearance'],policy)
        for mode in MODES:
            self.assertEqual(resolved[mode]['environment']['appearance'],policy)
        alternate=copy.deepcopy(self.source)
        alternate['environment']['appearance']['default']='aluminum'
        css=compile_outputs(alternate)['reference/css/tokens.css']
        self.assertIn('--dt-default-finish: aluminum;',css)
        self.assertIn('.dt, .dt[data-theme="aluminum"]',css)

    def test_alias_errors(self):
        for bad in ['{semantic.primary}','{materials.keys.missing}']:
            s=copy.deepcopy(self.source)
            s['semantic']['primary']=bad
            with self.assertRaises(ValueError):
                resolve(s,'steel')
        with self.assertRaises(ValueError):
            unique([('a',0),('a',1)])
        for path,value in [(('motion','up'),-2),(('primitives','colors','bone'),'#123'),(('primitives','size','touch'),12)]:
            s=copy.deepcopy(self.source)
            d=s
            for k in path[:-1]:
                d=d[k]
            d[path[-1]]=value
            with self.assertRaises((ValidationError, ValueError)):
                compile_outputs(s)

    def test_images(self):
        for f in ROOT.rglob('*.png'):
            with Image.open(f) as im:
                im.verify()
        atlas=read('atlas.json')
        with Image.open(ROOT/atlas['texture']) as im:
            self.assertEqual(im.mode,'RGBA')
            w,h=atlas['cellLogical']
            self.assertEqual(im.width, w*atlas['columns']*atlas['scale'])
            self.assertGreaterEqual(im.height//(h*atlas['scale'])*atlas['columns'],atlas['icons']['first']+len(read(atlas['icons']['order'])))
        for mode in MODES:
            for scale in (1,2):
                sections=read(f'reference/states/bounds@{scale}x.json')['sections']
                self.assertTrue(set(read('verification/component-checks.json')['families'])<=sections.keys())
                for name,parts in sections.items():
                    with Image.open(ROOT/f'reference/{mode}/{name}@{scale}x.png') as im:
                        for part in parts:
                            x,y,w,h=part['rect']
                            self.assertTrue(x>=-1 and y>=-1 and (x+w)*scale<=im.width+1 and (y+h)*scale<=im.height+1,(name,part))
            with Image.open(ROOT/f'reference/{mode.title()}.png') as im:
                self.assertEqual(im.size,(1920,1284))

    def test_approved_materials(self):
        bounds=read('reference/bounds.json')['rectangles']
        for mode in MODES:
            approved=Image.open(ROOT/f'reference/{mode.title()}.png').convert('RGB')
            for part in ['bone','metal','signal','rose','marine','resin','rest','down','latched','disabled','focus','compact']:
                x,y,w,h=bounds[part]
                left,top=round(2*x),round(2*y)
                original=approved.crop((left,top,left+2*w,top+2*h))
                new=Image.open(ROOT/f'reference/states/{mode}/{part}.png').convert('RGB')
                self.assertEqual(new.size,(w*2,h*2))
                error=sum(ImageStat.Stat(ImageChops.difference(original,new)).mean)/3
                self.assertLess(error,6,(mode,part,error))

    def test_fonts(self):
        fonts=ROOT/'assets/fonts'
        self.assertEqual(len(list(fonts.iterdir())),5)
        for f in fonts.iterdir():
            raw=f.read_bytes()
            if f.suffix=='.woff2':
                self.assertEqual(raw[:4],b'wOF2')
                self.assertEqual(struct.unpack('>I',raw[8:12])[0],len(raw))
            else:
                count=struct.unpack('>H',raw[4:6])[0]
                names={raw[i:i+4] for i in range(12,count*16+12,16)}
                self.assertTrue({b'cmap',b'head',b'name'}<=names)

    def test_css(self):
        css='\n'.join(p.read_text() for p in (ROOT/'reference/css').glob('*.css'))
        usage=set(re.findall(r'var\((--dt-[\w-]+)',css))
        names=set(re.findall(r'(--dt-[\w-]+):',css))
        self.assertEqual(usage-names,set())
        generated=(ROOT/'reference/css/tokens.css').read_text()
        for key in self.source['themes']['aluminum']:
            self.assertEqual(generated.count('--dt-'+key+':'),2,key)
            for mode in MODES:
                self.assertIn(f'--dt-{key}: '+resolve(self.source,mode)['theme'][key]+';',generated)
        self.assertRegex(css,r'\.dt \.draft\s*\{\s*--dt-focus: white;')

    def test_contrast(self):
        def luminance(s):
            values=[int(s[i:i+2],16)/255 for i in (1,3,5)]
            return sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for v,w in zip(values,[.2126,.7152,.0722]))
        for mode in MODES:
            data=resolve(self.source,mode)
            roles=data['theme']
            pairs=[(roles[f],roles[b]) for f in ['ink','muted','ok','fault'] for b in ['paper','plate','deck']]
            pairs.extend((v['face'],v['legend']) for v in data['materials']['keys'].values())
            pairs.append((roles['trace'],roles['draft']))
            for f,b in pairs:
                x,y=sorted(map(luminance,(f,b)))
                self.assertGreaterEqual((y+.05)/(x+.05),4.5,(mode,f,b))

    def test_manifest(self):
        for file,sha in read('manifest.json')['sha256'].items():
            self.assertEqual(hashlib.sha256((ROOT/file).read_bytes()).hexdigest(),sha,file)


if __name__=='__main__':
    unittest.main()
