const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const UPLOAD_DIR = path.join(__dirname, 'public', 'uploads');
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const upload = multer({ dest: UPLOAD_DIR, limits: { fileSize: 15 * 1024 * 1024 } });

function defaults(){
  return {
    passwords:{admin:'NCM@2026',hr:'HR@2026',trainer:'Trainer@2026'},
    settings:{
      siteTitle:'منصة التدريب والتطوير بالمركز الوطني للأرصاد لعام 2026',
      subtitle:'مبادرة نفذت بواسطة إدارة مكتب تنسيق المبادرات والبرامج الإقليمية',
      badge:'منصة رسمية للتدريب والتطوير',
      heroTitle:'استثمار خبرات المركز لنقل المعرفة ولبناء قدرات وطنية أكثر احترافية',
      heroText:'منصة تدريبية متكاملة تستهدف موظفي المركز الوطني للأرصاد والمراكز البيئية والجهات ذات العلاقة، وتتيح إدارة الدورات والتسجيل والرسوم والشهادات وفق مسار عمل واضح وقابل للتطوير.',
      targetTitle:'الفئات المستهدفة', initiativeTitle:'عن المبادرة',
      initiativeText:'تهدف المبادرة إلى إنشاء منصة تدريب وتطوير رسمية تستفيد من مقر التدريب بالمركز ومن خبرات موظفيه كمدربين، مع قابلية تحقيق إيرادات من البرامج المتخصصة والشراكات التدريبية.',
      galleryTitle:'صور المنصة والبرامج', galleryText:'يمكن للإدارة إضافة الصور وحذفها وتغيير ترتيبها وحجمها من لوحة الإدارة.',
      coursesTitle:'الدورات التدريبية', coursesText:'يمكن للإدارة إضافة وتعديل وحذف وإيقاف الدورات من لوحة التحكم.',
      certVerifyTitle:'التحقق من الشهادات', certVerifyText:'أدخل رقم الشهادة للتحقق من حالتها.',
      registerTitle:'نموذج طلب الالتحاق', registerText:'يتم حفظ الطلب داخل لوحة الإدارة مع إشعار تجريبي وسجل بريد.',
      kpiCourses:'دورات مفعلة', kpiRequests:'طلبات تدريب', kpiCerts:'شهادات صادرة', kpiRevenue:'ريال إيرادات مؤكدة',
      footer:'© منصة التدريب والتطوير بالمركز الوطني للأرصاد - إدارة مكتب تنسيق المبادرات والبرامج الإقليمية',
      targets:'موظفو المركز الوطني للأرصاد\nالمراكز البيئية الوطنية\nالجهات الحكومية ذات العلاقة',
      courseImageHeight:220, logoText:'NCM', logoSize:72, primary:'#0b6282', directEdit:false
    },
    smtp:{enabled:false,host:'',port:'587',user:'',pass:'',from:'training@ncm.gov.sa'},
    workflow:[
      'إنشاء الدورة وتحديد السعر والتاريخ والمدرب وعدد المقاعد','نشر الدورة أو إيقافها من لوحة الإدارة','استقبال طلبات التسجيل وفرزها حسب الجهة والدورة','إشعار المتدرب بإجراء السداد أو الإعفاء حسب الفئة','تأكيد السداد وتغيير حالة الطلب إلى مقبول','تنفيذ التدريب حضوريًا أو افتراضيًا أو هجينًا','تسجيل الحضور والتقييم النهائي','اعتماد الشهادة من الإدارة وإصدار رقم تحقق','إغلاق الدورة وتحديث تقرير الإيرادات والمستفيدين'
    ].map((title,i)=>({id:i+1,title,active:true})),
    images:[
      {id:1,title:'التدريب الحضوري في مقر المركز',url:'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=60',size:'normal'},
      {id:2,title:'برامج تخصصية للجهات البيئية',url:'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=60',size:'normal'}
    ],
    courses:[
      {id:1,title:'أساسيات الأرصاد الجوية والتنبؤات',trainer:'مدرب من المركز الوطني للأرصاد',date:'2026-07-15',price:450,seats:25,type:'حضوري',image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=60',description:'برنامج تأسيسي يشرح مفاهيم الطقس والتنبؤات وآليات قراءة النشرات الجوية.',published:true,certEnabled:true,curriculum:'المحور 1: مفاهيم الطقس.\nالمحور 2: قراءة النشرات.\nالمحور 3: تطبيق عملي.',attachments:[],link:'https://teams.microsoft.com'},
      {id:2,title:'تطبيقات نظم المعلومات الجغرافية GIS',trainer:'مختص GIS من المركز',date:'2026-08-05',price:450,seats:20,type:'هجين',image:'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=900&q=60',description:'تدريب عملي على الخرائط الرقمية وربط البيانات الجغرافية بالبيانات البيئية والأرصادية.',published:true,certEnabled:true,curriculum:'مقدمة GIS\nالبيانات الجغرافية\nتطبيق عملي.',attachments:[],link:'https://teams.microsoft.com'}
    ],
    requests:[], exams:[
      {id:1,courseId:1,title:'اختبار أساسيات الأرصاد الجوية',visible:false,passScore:60,questions:[
        {text:'ما المقصود بالتنبؤ الجوي؟',type:'mcq',options:['تقدير حالة الطقس مستقبلًا','قياس درجة الحرارة فقط','رسم خريطة فقط','تسجيل الحضور'],answer:0,points:25},
        {text:'أي أداة تستخدم لرصد الهطول؟',type:'mcq',options:['البارومتر','مقياس المطر','البوصلة','المجهر'],answer:1,points:25},
        {text:'صح أم خطأ: الضغط الجوي من عناصر الطقس.',type:'tf',options:['صح','خطأ'],answer:0,points:25},
        {text:'اختر العنصر المرتبط بسرعة الرياح.',type:'mcq',options:['الأنيمومتر','الترمومتر','الهيدرومتر','الكاميرا'],answer:0,points:25}
      ]}
    ], submissions:[], certs:[], emailLog:[], backups:[]
  };
}
function readDB(){ if(!fs.existsSync(DB_FILE)) writeDB(defaults()); return JSON.parse(fs.readFileSync(DB_FILE,'utf8')); }
function writeDB(db){ fs.writeFileSync(DB_FILE, JSON.stringify(db,null,2)); }
function nextId(arr){ return (arr.reduce((m,x)=>Math.max(m, Number(x.id)||0),0)+1); }
function backup(label='auto'){ const db = readDB(); db.backups = db.backups || []; db.backups.unshift({id:Date.now(),label,createdAt:new Date().toISOString(),snapshot:JSON.stringify({...db,backups:[]})}); db.backups = db.backups.slice(0,10); writeDB(db); }
function auth(role){ return (req,res,next)=>{ const r=req.headers['x-role']; if(r===role || r==='admin') return next(); res.status(403).json({error:'غير مصرح'}); }; }
function sendMail(to,subject,body){ const db=readDB(); db.emailLog.unshift({id:Date.now(),to,subject,body,createdAt:new Date().toISOString(),status: db.smtp?.enabled?'جاهز SMTP':'تجريبي داخل المنصة'}); writeDB(db); }

app.use(express.json({limit:'20mb'}));
app.use(express.static(path.join(__dirname,'public')));

app.get('/api/state',(req,res)=>{ const db=readDB(); res.json(db); });
app.post('/api/login',(req,res)=>{ const {role,password}=req.body; const db=readDB(); if(db.passwords?.[role]===password) res.json({ok:true,role}); else res.status(401).json({error:'كلمة المرور غير صحيحة'}); });
app.post('/api/password',auth('admin'),(req,res)=>{ const {role,currentPassword,newPassword}=req.body; const db=readDB(); if(db.passwords[role]!==currentPassword) return res.status(400).json({error:'كلمة المرور الحالية غير صحيحة'}); db.passwords[role]=newPassword; writeDB(db); res.json({ok:true}); });
app.post('/api/settings',auth('admin'),(req,res)=>{ backup('قبل تحديث الإعدادات'); const db=readDB(); db.settings={...db.settings,...req.body}; writeDB(db); res.json(db.settings); });
app.post('/api/smtp',auth('admin'),(req,res)=>{ const db=readDB(); db.smtp={...db.smtp,...req.body}; writeDB(db); res.json(db.smtp); });
app.post('/api/test-email',auth('admin'),(req,res)=>{ const {to}=req.body; sendMail(to||'test@example.com','رسالة تجريبية من منصة التدريب','تم إرسال هذه الرسالة كسجل تجريبي.'); res.json({ok:true}); });

app.post('/api/upload',auth('admin'),upload.single('file'),(req,res)=>{ const ext=path.extname(req.file.originalname); const newName=req.file.filename+ext; fs.renameSync(req.file.path,path.join(UPLOAD_DIR,newName)); res.json({url:'/uploads/'+newName,name:req.file.originalname}); });

app.post('/api/images',auth('admin'),(req,res)=>{ backup('قبل تعديل الصور'); const db=readDB(); const img={id:nextId(db.images),...req.body}; db.images.push(img); writeDB(db); res.json(img); });
app.put('/api/images/:id',auth('admin'),(req,res)=>{ const db=readDB(); const i=db.images.findIndex(x=>x.id==req.params.id); if(i<0)return res.status(404).json({error:'غير موجود'}); db.images[i]={...db.images[i],...req.body}; writeDB(db); res.json(db.images[i]); });
app.delete('/api/images/:id',auth('admin'),(req,res)=>{ const db=readDB(); db.images=db.images.filter(x=>x.id!=req.params.id); writeDB(db); res.json({ok:true}); });

app.post('/api/courses',auth('admin'),(req,res)=>{ backup('قبل إضافة دورة'); const db=readDB(); const c={id:nextId(db.courses),published:true,certEnabled:true,attachments:[],...req.body}; db.courses.push(c); writeDB(db); res.json(c); });
app.put('/api/courses/:id',auth('admin'),(req,res)=>{ const db=readDB(); const i=db.courses.findIndex(x=>x.id==req.params.id); if(i<0)return res.status(404).json({error:'غير موجود'}); db.courses[i]={...db.courses[i],...req.body}; writeDB(db); res.json(db.courses[i]); });
app.delete('/api/courses/:id',auth('admin'),(req,res)=>{ const db=readDB(); db.courses=db.courses.filter(x=>x.id!=req.params.id); writeDB(db); res.json({ok:true}); });

app.post('/api/requests',(req,res)=>{ const db=readDB(); const r={id:nextId(db.requests),createdAt:new Date().toISOString(),status:'تحت المراجعة',payment:'بانتظار السداد',paid:false,attendance:false,grade:null,type:req.body.type||'external',notes:'',...req.body}; db.requests.push(r); writeDB(db); sendMail(r.email,'استلام طلب التدريب','تم استلام طلبك رقم '+r.id+' وهو تحت المراجعة.'); res.json(r); });
app.put('/api/requests/:id',auth('hr'),(req,res)=>{ const db=readDB(); const i=db.requests.findIndex(x=>x.id==req.params.id); if(i<0)return res.status(404).json({error:'غير موجود'}); db.requests[i]={...db.requests[i],...req.body}; writeDB(db); if(req.body.status) sendMail(db.requests[i].email,'تحديث حالة طلب التدريب','حالة طلبك رقم '+db.requests[i].id+': '+db.requests[i].status); res.json(db.requests[i]); });
app.get('/api/status/:q',(req,res)=>{ const db=readDB(); const q=decodeURIComponent(req.params.q||'').trim(); res.json(db.requests.filter(r=>String(r.id)===q || r.email===q || r.name?.includes(q) || r.empId===q || r.nationalId===q)); });

app.post('/api/workflow',auth('admin'),(req,res)=>{ const db=readDB(); const w={id:nextId(db.workflow),title:req.body.title,active:true}; db.workflow.push(w); writeDB(db); res.json(w); });
app.put('/api/workflow/:id',auth('admin'),(req,res)=>{ const db=readDB(); const i=db.workflow.findIndex(x=>x.id==req.params.id); if(i<0)return res.status(404).json({error:'غير موجود'}); db.workflow[i]={...db.workflow[i],...req.body}; writeDB(db); res.json(db.workflow[i]); });
app.delete('/api/workflow/:id',auth('admin'),(req,res)=>{ const db=readDB(); db.workflow=db.workflow.filter(x=>x.id!=req.params.id); writeDB(db); res.json({ok:true}); });

app.post('/api/exams',auth('trainer'),(req,res)=>{ const db=readDB(); const e={id:nextId(db.exams),visible:false,passScore:60,questions:[],...req.body}; db.exams.push(e); writeDB(db); res.json(e); });
app.put('/api/exams/:id',auth('trainer'),(req,res)=>{ const db=readDB(); const i=db.exams.findIndex(x=>x.id==req.params.id); if(i<0)return res.status(404).json({error:'غير موجود'}); db.exams[i]={...db.exams[i],...req.body}; writeDB(db); res.json(db.exams[i]); });
app.delete('/api/exams/:id',auth('trainer'),(req,res)=>{ const db=readDB(); db.exams=db.exams.filter(x=>x.id!=req.params.id); writeDB(db); res.json({ok:true}); });
app.get('/api/exams/visible',(req,res)=>{ const db=readDB(); res.json(db.exams.filter(e=>e.visible)); });
app.post('/api/submissions',(req,res)=>{ const db=readDB(); const e=db.exams.find(x=>x.id==req.body.examId); if(!e)return res.status(404).json({error:'الاختبار غير موجود'}); let score=0; e.questions.forEach((q,i)=>{ if(Number(req.body.answers?.[i])===Number(q.answer)) score += Number(q.points||0); }); const s={id:nextId(db.submissions),createdAt:new Date().toISOString(),status:'تم التصحيح تلقائيًا',score,approved:false,feedback:'',...req.body}; db.submissions.push(s); writeDB(db); sendMail(s.email,'نتيجة الاختبار','تم رصد درجتك التجريبية: '+score); res.json(s); });
app.put('/api/submissions/:id',auth('trainer'),(req,res)=>{ const db=readDB(); const i=db.submissions.findIndex(x=>x.id==req.params.id); if(i<0)return res.status(404).json({error:'غير موجود'}); db.submissions[i]={...db.submissions[i],...req.body,status:req.body.status||'تصحيح يدوي'}; writeDB(db); res.json(db.submissions[i]); });

app.post('/api/certs',auth('admin'),(req,res)=>{ const db=readDB(); const no='NCM-2026-'+String(nextId(db.certs)).padStart(3,'0'); const c={id:nextId(db.certs),certNo:no,createdAt:new Date().toISOString(),approved:true,...req.body}; db.certs.push(c); writeDB(db); sendMail(c.email,'إصدار شهادة تدريب','تم إصدار شهادتك برقم تحقق: '+no); res.json(c); });
app.put('/api/certs/:id',auth('admin'),(req,res)=>{ const db=readDB(); const i=db.certs.findIndex(x=>x.id==req.params.id); if(i<0)return res.status(404).json({error:'غير موجود'}); db.certs[i]={...db.certs[i],...req.body}; writeDB(db); res.json(db.certs[i]); });
app.delete('/api/certs/:id',auth('admin'),(req,res)=>{ const db=readDB(); db.certs=db.certs.filter(x=>x.id!=req.params.id); writeDB(db); res.json({ok:true}); });
app.get('/api/certs/:no',(req,res)=>{ const db=readDB(); const c=db.certs.find(x=>x.certNo===req.params.no); if(!c)return res.status(404).json({error:'غير موجود'}); res.json(c); });

app.get('/api/backup',(req,res)=>{ const db=readDB(); res.setHeader('Content-Type','application/json'); res.setHeader('Content-Disposition','attachment; filename="ncm-lms-v9-backup.json"'); res.send(JSON.stringify(db,null,2)); });
app.post('/api/backup/import',auth('admin'),(req,res)=>{ writeDB(req.body); res.json({ok:true}); });
app.post('/api/reset',auth('admin'),(req,res)=>{ writeDB(defaults()); res.json({ok:true}); });

app.listen(PORT,()=>console.log('NCM LMS V9 running on '+PORT));
