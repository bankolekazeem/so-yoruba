import os,wave,struct,math,tempfile
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));TMP=tempfile.mkdtemp()+'/'
for n,s,a,b,c in(('t',20,9000,40000,60000),('t2',9,9000,20000,30000)):
    w=wave.open(TMP+n+'.wav','wb');w.setparams((1,2,44100,0,'NONE',''));w.writeframes(b''.join(struct.pack('<h',int(9000*math.sin(i/s)) if a<i<b else 0) for i in range(c)));w.close()
