"""Compile portable outputs. No repository imports or network access required."""
import argparse, csv, hashlib, io, json, re
from pathlib import Path
from posixpath import normpath
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SOURCES = 'primitives motion themes materials semantic components environment'.split()
VERSION = (ROOT/'VERSION').read_text().strip()
REF = re.compile(r'\{([a-zA-Z0-9_.-]+)\}')
MODES = ('aluminum', 'steel')


def require(ok, message):
    if not ok:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for k, v in pairs:
        require(k not in result, f'Duplicate key {k}')
        result[k] = v
    return result


def read(path):
    return json.loads((ROOT/path).read_text(), object_pairs_hook=unique,
                      parse_constant=lambda n: require(False, f'Invalid number {n}'))


def dump(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2, allow_nan=False)+'\n'


def mix(a, b, weight):
    """Interpolate encoded sRGB. Round each output channel half up."""
    return '#' + bytes(int(x*weight + y*(1-weight) + .5)
                       for x, y in zip(bytes.fromhex(a[1:]), bytes.fromhex(b[1:]), strict=True)).hex()


def resolve_shell(result, mode):
    theme = result['theme']
    shell = result['materials']['shell']
    colors = result['semantic']['shell']
    policy = result['environment']['shellTint']
    require(set(colors) == set(result['primitives']['shellTints']) == set(policy['choices']), 'Tint keys')
    m = shell['mix']
    for name, recipe in shell['gradients'].items():
        stops = recipe['stops']
        require(all(x[0] <= y[0] for x, y in zip(stops, stops[1:])), 'Stop order '+name)
        require(recipe['kind'] == {'alloy':'angular', 'pinCore':'radial', 'grooves':'radial'}.get(name,'linear'),
                'Wrong gradient type '+name)
    offsets = shell['bezelStops']
    require(0 == offsets[0] < offsets[1] < offsets[2] < offsets[3] == 1, 'Bezel stops')
    require(all(0 <= v <= 1 for v in m.values() if isinstance(v, (int,float))), 'Mix range')
    require(0 < shell['railFade'] <= 1 and all(0 <= shell[a] <= 360 for a in ['railAngle','bezelAngle']), 'Rail')
    require(all(re.fullmatch(r'#[0-9a-fA-F]{6}', v) for v in
                [*colors.values(),theme['shellBase'],theme['deck'],m['deepBase'],m['lightBase'],m['labelBase']]),
            'Shell blends require opaque RGB')
    c = result['components']['shell']
    require(c['fastener']['maxPerPanel'] <= 2 and c['fastener']['coreInset']*2 < c['fastener']['diameter'], 'Pin size')
    require(0 < c['dial']['innerRadius'] < c['dial']['fadeRadius'] < c['dial']['outerRadius'] == c['dial']['field']/2, 'Groove mask')
    for name, tint in colors.items():
        require(tint == result['primitives']['shellTints'][name], 'Misbound tint '+name)
        panel = mix(tint,theme['shellBase'],m['panel'])
        label = mix(m['labelBase'],panel,m['steelLabel']) if mode == 'steel' else panel
        mid = mix(tint,theme['deck'],m['mid'])
        light = mix(tint,m['lightBase'],m['light'])
        deep = mix(tint,m['deepBase'],m['deep'])
        colors[name] = dict(tint=tint, panel=panel, labelBase=label, ink=theme['shellInk'],
                            secondary=theme['shellSecondary'], focus=theme['shellFocus'],
                            bed=theme['shellBed'], groove=theme['shellGroove'], dial=deep,
                            bezel=dict(kind='linear', angle=shell['bezelAngle'],
                                       stops=list(map(list, zip(offsets, [light,mid,tint,deep])))),
                            rail=dict(kind='linear', angle=shell['railAngle'],
                                      stops=[[0,label],[shell['railFade'],theme['plate']]]))


def resolve(source, mode):
    root = {**source, 'theme': source['themes'][mode]}

    def visit(value, trail=()):
        if isinstance(value, list):
            return [visit(v, trail) for v in value]
        if isinstance(value, dict):
            return {k: visit(v, trail) for k, v in value.items()}
        if isinstance(value, str) and ('{' in value or '}' in value):
            match = REF.fullmatch(value)
            require(match, f'Malformed alias {value}')
            key = match[1]
            require(key not in trail, 'Cycle '+' -> '.join((*trail, key)))
            dest = root
            for part in key.split('.'):
                if isinstance(dest, str) and REF.fullmatch(dest):
                    dest = visit(dest, (*trail,key))
                require(isinstance(dest, dict) and part in dest, f'Unknown token {key}')
                dest = dest[part]
            return visit(dest, (*trail, key))
        return value

    result = visit({k: v for k, v in root.items() if k != 'themes'})
    # Material-dependent placeholders belong only in the authoring recipe.
    m = result['materials']
    for material in m['keys'].values():
        require(material['finish'] in m['gradients'],'Unknown finish')
        material['layers'] = m['gradients'][material['finish']]
        material['shadows'] = [
            [*row[:-1], {'$lip':material['lip'], '$topHighlight':'#ffffff%02x' % round(255*material['topHighlight'])}.get(row[-1],row[-1])]
            for row in m['rest']]
    del m['rest']
    resolve_shell(result, mode)
    return result


def flatten(value, prefix=''):
    if isinstance(value, (dict,list)):
        pairs = value.items() if isinstance(value, dict) else enumerate(value)
        for k, v in pairs:
            yield from flatten(v, f'{prefix}.{k}' if prefix else str(k))
    else:
        yield prefix, value


def css(data):
    def gradient(layers):
        return ', '.join('linear-gradient('+str(a)+'deg, '+', '.join(f'{color} {pos*100:g}%' for pos,color in stops)+')' for a,*stops in layers)
    def shadow(rows):
        return ', '.join(('inset ' if inside else '')+f'{x}px {y}px {b}px {color}' for inside,x,y,b,color in rows)
    def paint(recipe):
        angle = str(recipe['angle'])+'deg'
        kind = recipe['kind']
        start = {'linear':'linear-gradient('+angle, 'angular':'conic-gradient(from '+angle,
                 'radial':'radial-gradient(circle at center'}[kind]
        return start+', '+', '.join(f'{color} {pos*100:g}%' for pos,color in recipe['stops'])+')'
    base = data['aluminum']
    m = base['materials']
    default = base['environment']['appearance']['default']
    common = {'default-finish':default, **base['primitives']['colors']}
    common.update({k:f'{v}px' for k,v in base['primitives']['size'].items()})
    common.update({k:f'{base["motion"][k]}ms' for k in ('down','up','change','confirm')})
    common['release-curve'] = 'cubic-bezier('+','.join(map(str,base['motion']['releaseCurve']))+')'
    common['socket'] = m['socket']
    common['tile'] = str(m['grain']['tile'])+'px'
    tint = base['environment']['shellTint']
    common['segments'] = base['components']['shell']['strip']['segments']
    common['default-tint'] = tint['default']
    common['tints'] = ' '.join(tint['choices'])
    for name, value in base['primitives']['shellTints'].items():
        common['tint-'+name] = value
    for name, v in m['shell'].items():
        if isinstance(v,str):
            common['shell-'+name] = v
        elif name in ('etch','relief','glassInset','bezelEdge'):
            common['shell-'+name] = shadow(v)
    for name, g in m['shell']['gradients'].items():
        if name == 'grooves':
            pitch = base['components']['shell']['dial']['pitch']
            common['shell-grooves'] = 'repeating-radial-gradient(circle, '+', '.join(
                f'{col} {pos*pitch:g}px' for pos,col in g['stops'])+')'
        else:
            common['shell-'+name] = paint(g)
    for name, parts in base['components']['shell'].items():
        for prop, v in (parts.items() if isinstance(parts,dict) else [('',parts)]):
            if prop in ('segments','markers','maxPerPanel'): continue
            common['shell-'+name+('-'+prop if prop else '')] = ' '.join(
                str(x)+'px' for x in (v if isinstance(v,list) else [v]))
    for name, g in m['gradients'].items():
        common['gradient-'+name] = gradient(g)
    for name, key in m['keys'].items():
        common[name+'-print'] = key['legend']
        common[name+'-shadow'] = shadow(key['shadows'])
    for name in ('down','latched'):
        common[name+'-shadow'] = shadow(m[name])
    def block(selector, variables):
        return selector+' {\n'+''.join(f'  --dt-{k}: {v};\n' for k,v in variables.items())+'}\n'
    out = '/* Generated by tools/build.py */\n'+block('.dt',common)
    for name, tree in data.items():
        selector = ('.dt, ' if name==default else '')+f'.dt[data-theme="{name}"]'
        props = {'role-'+k.replace('.','-'):str(v) for k,v in flatten(tree['semantic']) if not k.startswith('shell.') and isinstance(v,str) and v.startswith('#') and not re.search(r'\.\d',k)}
        props.update({k.replace('.','-'):f'{v}px' for k,v in flatten(tree['components']) if k.split('.')[0] in ['data','navigation','organization','visualization','system','feedback','selection','field','overlay','layout'] and isinstance(v,(float,int)) and not re.search('Fraction|primaryPerGroup|shadow',k)})
        scheme = 'dark' if name=='steel' else 'light'
        out += block(selector,{'finish':name, **tree['theme'], **props}).replace(' {\n',f' {{\n  color-scheme: {scheme};\n')
    for name in (default, *[n for n in data if n != default]):
        for color in (tint['default'], *[k for k in tint['choices'] if k != tint['default']]):
            selector = '.dt'+(f'[data-theme="{name}"]' if name != default else '')
            if color != tint['default']:
                selector += f'[data-tint="{color}"]'
            values = data[name]['semantic']['shell'][color]
            out += block(selector, {'shell-'+k:paint(v) if isinstance(v,dict) else v for k,v in values.items()})
    return out


def guide():
    order = [ROOT/'AGENTS.md',ROOT/'DESIGN.md']
    for folder in ['foundations','layout','interaction','components','prompts','verification']:
        order += sorted((ROOT/folder).glob('*.md'))
    order += [ROOT/'PAINT.md',ROOT/'tokens/README.md']
    sections = ['# Datum '+VERSION+' · Complete design guide\n\nGenerated from the repository. Use the linked files for visual comparison.']
    for path in order:
        def link(match):
            target = match[1]
            if '://' in target or target.startswith('#'):
                return match[0]
            return ']('+normpath(str(path.parent.relative_to(ROOT))+'/'+target)+')'
        sections.append(re.sub(r'\]\(([^)]+)\)',link,path.read_text().strip()))
    sections.append('# Token sources\n\nEach block below is one file. Resolve references according to the token guide.')
    for file in [f'tokens/{n}.json' for n in SOURCES]+['atlas.json']:
        sections.append('## '+file+'\n\n```json\n'+dump(read(file))+'```')
    return '\n\n---\n\n'.join(sections)+'\n'


def compile_outputs(source):
    import jsonschema
    schema = read('tokens/schema.json')
    jsonschema.Draft202012Validator.check_schema(schema)
    jsonschema.Draft202012Validator(schema).validate(source)
    modes = {k:resolve(source,k) for k in MODES}
    light = modes['aluminum']
    require(set(light['theme'])==set(modes['steel']['theme']), 'Unpaired theme roles')
    for mode in modes.values():
        for name, key in mode['materials']['keys'].items():
            require(re.fullmatch(r'#[0-9a-f]{6}',key['face']),f'Invalid face for {name}')
        require(mode['components']['key']['materials']['primary']==mode['semantic']['primary'],'Primary binding')
        for name, value in mode['primitives']['size'].items():
            require(isinstance(value,int) and value>0,name)
        for name,role in mode['theme'].items():
            require(re.fullmatch(r'#[0-9a-f]{6}([0-9a-f]{2})?', role),name)
        p,c = mode['environment']['profiles'],mode['components']
        require(p['touch']['hit']>=44 and p['compact']['key']>=28, 'Target size')
        require(c['key']['height']==p['standard']['key'] and c['key']['lip']==mode['motion']['travel'],'Key geometry')
        require(mode['motion']['down']<mode['motion']['up'],'Key timing')
        for layers in mode['materials']['gradients'].values():
            for angle,*stops in layers:
                require(0<=angle<=360 and all(0<=a[0]<=b[0]<=1 for a,b in zip(stops,stops[1:])), 'Gradient bounds')
        for _,v in flatten(mode):
            require(not isinstance(v,str) or not v.startswith(('$','{')), 'Unresolved '+str(v))
    table = io.StringIO()
    writer = csv.writer(table,lineterminator='\n')
    writer.writerow(['path','aluminum','steel'])
    left,right = [dict(flatten(modes[n])) for n in MODES]
    require(left.keys()==right.keys(),'Unequal token paths')
    for k in left:
        writer.writerow([k,*[json.dumps(v) if not isinstance(v,str) else v for v in (left[k],right[k])]])
    legacy = dict(appearance=source['environment']['appearance'],shellTint=source['environment']['shellTint'],
                  shell={k:modes[k]['semantic']['shell'] for k in MODES},theme={k:modes[k]['theme'] for k in MODES}, colors=light['primitives']['colors'],
                  size=light['primitives']['size'],motion={k:light['motion'][k] for k in ('down','up','change','confirm')})
    surfaces = json.loads(re.sub(r'\{primitives\.(colors\.[a-z]+)\}',r'\1',dump(source['materials'])).replace('"$','"'))
    for k in ('planes','rubber','shell'):surfaces.pop(k)
    comp = json.loads(dump(light["components"]))
    material_names = {key["face"]:name for name,key in light["materials"]["keys"].items()}
    comp['key']['materials'] = {role:material_names[spec['face']] for role,spec in comp['key']['materials'].items()}
    return {'tokens/resolved.json':dump({'version':VERSION,'appearance':source['environment']['appearance'],'shellTint':source['environment']['shellTint'],**modes}),'tokens/tokens.csv':table.getvalue(),
            'tokens.json':dump(legacy),'components.json':dump({'version':VERSION,**comp}),
            'surfaces.json':dump({'version':VERSION,**surfaces,'shell':light['materials']['shell']}),'reference/css/tokens.css':css(modes),
            'DATUM-COMPLETE.md':guide()}


def files():
    for f in sorted(ROOT.rglob('*')):
        rel = f.relative_to(ROOT)
        if f.is_file() and not any(p.startswith('.') or p in ['__pycache__','node_modules'] for p in rel.parts):
            yield f


def check_assets():
    for f in files():
        if f.suffix=='.json':
            read(f)
        if f.suffix=='.svg':
            ET.parse(f)
        pattern = {'.md':r'\]\(([^)]+)\)', '.html':r'(?:href|src)="([^"]+)"', '.css':r'(?:url\(|@import )"([^"]+)"'}.get(f.suffix)
        if pattern:
            for link in re.findall(pattern,f.read_text()):
                if link.startswith(('#','data:')):continue
                target = (f.parent/link.split('#')[0]).resolve()
                require(target.is_relative_to(ROOT) and target.exists(),f'{f.name} broken dependency {link}')
    atlas = read('atlas.json')
    require((ROOT/atlas['texture']).exists(),'Missing atlas')
    checks = read('verification/component-checks.json')['shell']
    shell = atlas['shell']
    for asset in [shell['texture'],*shell['vector'].values()]:
        require((ROOT/asset).is_file() and (ROOT/asset).resolve().is_relative_to(ROOT),asset)
    for theme in MODES:
        for scale in checks['scales']:
            for tint in checks['tints']:
                require((ROOT/f'reference/shell/{theme}-{tint}@{scale}x.png').is_file(),tint)
            for section in ('assembly','contexts','materials'):
                require((ROOT/f'reference/{theme}/{section}@{scale}x.png').is_file(),section)
    for name in read(atlas['icons']['order']):
        require((ROOT/'assets/icons'/f'{name}.svg').is_file(),name)
    for case in read('verification/component-checks.json')['families']:
        require((ROOT/f'components/{case}.md').is_file(),case)
        for theme in MODES:
            for scale in (1,2):
                require((ROOT/f'reference/{theme}/{case}@{scale}x.png').is_file(),case)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--write',action='store_true',help='Regenerate exports and manifest')
    args = parser.parse_args()
    def emit(file,text):
        path = ROOT/file
        if args.write:
            path.write_text(text)
        require(path.exists() and path.read_bytes()==text.encode(), 'Stale export '+file)
    source = {k:read('tokens/'+k+'.json') for k in SOURCES}
    for file,text in compile_outputs(source).items():
        emit(file,text)
    check_assets()
    checks = {f.relative_to(ROOT).as_posix(): hashlib.sha256(f.read_bytes()).hexdigest() for f in files() if f.name!='manifest.json'}
    emit('manifest.json', dump(dict(version=VERSION,entry='AGENTS.md',resolved='tokens/resolved.json',sha256=checks)))
    print(f'Datum {VERSION} verified · {len(checks)} files')


if __name__=='__main__':
    main()
