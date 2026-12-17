"""Portable artifact and mutation checks. Executes in memory."""
import copy
import csv
import hashlib
import json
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

    def test_shell_palettes(self):
        data=read('tokens/resolved.json')
        tints=['blue','rose','graphite','pearl']
        policy=dict(default='blue',choices=tints,persistPreference=True,allowSwitching=True)
        self.assertEqual(data['shellTint'],policy)
        self.assertEqual(read('tokens.json')['shellTint'],policy)
        self.assertEqual(read('verification/component-checks.json')['shell']['tints'],tints)
        with (ROOT/'tokens/tokens.csv').open(newline='') as f:
            table={row['path']:row for row in csv.DictReader(f)}
        for mode in MODES:
            tree=data[mode]
            self.assertEqual(tree['environment']['shellTint'],policy)
            self.assertEqual(tree['semantic']['shell'],read('tokens.json')['shell'][mode])
            self.assertEqual(tree['components']['shell'],read('components.json')['shell'])
            self.assertEqual(tree['materials']['shell'],read('surfaces.json')['shell'])
            self.assertEqual(set(tree['semantic']['shell']),set(tints))
            for tint in tints:
                palette=tree['semantic']['shell'][tint]
                self.assertEqual(palette['tint'],tree['primitives']['shellTints'][tint])
                self.assertEqual(palette['panel'],table['semantic.shell.'+tint+'.panel'][mode])
                self.assertEqual(palette['bezel']['stops'][2],[.54,palette['tint']])
                self.assertEqual(palette['bezel']['stops'][-1],[1,palette['dial']])
                self.assertEqual(palette['rail']['stops'],[[0,palette['labelBase']],[.31,tree['theme']['plate']]])
        blue=data['steel']['semantic']['shell']['blue']
        self.assertEqual([blue['panel'],blue['labelBase']],['#4b6d80','#3c5666'])
        alt=copy.deepcopy(self.source)
        alt['environment']['shellTint']['default']='rose'
        out=compile_outputs(alt)
        self.assertIn('--dt-default-tint: rose;',out['reference/css/tokens.css'])
        self.assertEqual(json.loads(out['tokens/resolved.json'])['shellTint']['default'],'rose')
        self.assertEqual(json.loads(out['tokens.json'])['appearance'],data['appearance'])

    def test_shell_validation(self):
        for keys,value in [
                (('environment','shellTint','default'),'marine'),
                (('semantic','shell','blue'),'{primitives.shellTints.rose}'),
                (('components','shell','fastener','maxPerPanel'),3),
                (('components','shell','dial','outerRadius'),38),
                (('components','shell','strip','segments'),11),
                (('materials','shell','mix','panel'),2),
                (('materials','shell','bezelStops'),[0,.6,.4,1]),
                (('materials','shell','gradients','alloy','kind'),'linear')]:
            source=copy.deepcopy(self.source)
            target=source
            for k in keys[:-1]:
                target=target[k]
            target[keys[-1]]=value
            with self.subTest(key=keys),self.assertRaises((ValueError,ValidationError)):
                compile_outputs(source)

    def test_shell_atlas(self):
        atlas=read('atlas.json')['shell']
        checks=read('verification/component-checks.json')['shell']
        parts=read('reference/shell/bounds.json')['parts']
        cols,scale=atlas['columns'],atlas['scale']
        w,h=[size*scale for size in atlas['cellLogical']]
        cells=[(part['index'],part) for part in atlas['parts'].values()]
        self.assertEqual(set(atlas['rows']),set(MODES))
        for mode in MODES:
            self.assertEqual(set(atlas['rows'][mode]),set(checks['tints']))
            for tint,row in atlas['rows'][mode].items():
                cells.extend((row*cols+v['column'],v) for v in atlas['variants'].values())
                for d in checks['scales']:
                    with Image.open(ROOT/f'reference/shell/{mode}-{tint}@{d}x.png') as image:
                        for part in parts:
                            x,y,dx,dy=part['rect']
                            self.assertTrue(0<=x<x+dx<=image.width/d and 0<=y<y+dy<=image.height/d,part)
        self.assertEqual(sorted(i for i,_ in cells),list(range(len(cells))))
        with Image.open(ROOT/atlas['texture']) as sheet:
            self.assertEqual(sheet.mode,'RGBA')
            self.assertEqual(sheet.size,(w*cols,h*len(cells)//cols))
            for i,part in cells:
                x,y=i%cols*w,i//cols*h
                alpha=sheet.crop((x,y,x+w,y+h)).getchannel('A')
                self.assertTrue(alpha.getbbox(),i)
                self.assertEqual(alpha.getpixel((0,0)),0)
                for axis,size in enumerate(part['size']):
                    self.assertLessEqual(part.get('inset',0)*2,size)
                    span=(size+part['outset']*2)*scale
                    self.assertLessEqual(span,(w,h)[axis])
                    margin=((w,h)[axis]-span)/2
                    bounds=alpha.getbbox()
                    self.assertGreaterEqual(bounds[axis],margin,i)
                    self.assertLessEqual(bounds[axis+2],(w,h)[axis]-margin,i)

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
            for shell in data['semantic']['shell'].values():
                pairs.extend((shell[role],shell['labelBase']) for role in ['ink','secondary'])
                for bg in ['labelBase','panel']:
                    x,y=sorted(map(luminance,(shell['focus'],shell[bg])))
                    self.assertGreaterEqual((y+.05)/(x+.05),3,(mode,shell['tint'],bg))
            for f,b in pairs:
                x,y=sorted(map(luminance,(f,b)))
                self.assertGreaterEqual((y+.05)/(x+.05),4.5,(mode,f,b))

    def test_manifest(self):
        for file,sha in read('manifest.json')['sha256'].items():
            self.assertEqual(hashlib.sha256((ROOT/file).read_bytes()).hexdigest(),sha,file)


if __name__=='__main__':
    unittest.main()
