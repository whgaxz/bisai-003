f=require('fs');p='/input/';[a]=f.readdirSync(p);f.writeFileSync(`/output/${a.slice(0,-2)}out`,`${f.readFileSync(p+a)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
