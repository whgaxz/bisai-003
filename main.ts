fs=require('fs'),i=fs.readdirSync('/input')[0],fs.writeFileSync('/output/'+i.slice(0,-2)+'out',`${fs.readFileSync('/input/'+i)}`.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
