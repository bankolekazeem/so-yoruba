# The privacy note must match the code: the recording phone uploads locked copies to a public place.
from common import ROOT
import re
readme=open(ROOT+'/README.md',encoding='utf-8').read();page=open(ROOT+'/index.html',encoding='utf-8').read()
where=re.search(r'<details id="where">(.*?)</details>',page,re.S).group(1)
assert 'never uploaded' not in readme+page
for name,text in(('README',readme),('parents page',where)):
    for word in('ecording phone','public','GitHub','locked','family code','not delete','so-yoruba-voices','not locked'):
        assert word in text,f'{name} does not mention: {word}'
print('privacy note ok')
