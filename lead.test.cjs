const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const code=fs.readFileSync('public/lead.js','utf8');
const complete={enquiriesEnabled:true,formspreeFormId:'test123',privacy:{controller:'Example',contact:'test@example.org',retention:'Test',processing:'Test'}};
function load(config,valid=true){
 const button={disabled:true},status={textContent:''},listeners={};
 const form={querySelector:()=>button,reportValidity:()=>valid,addEventListener:(k,v)=>listeners[k]=v};
 const window={ESGIQ_CONFIG:config,addEventListener:()=>{}};
 vm.runInNewContext(code,{window,document:{querySelector:s=>s==='#lead-form'?form:status}});
 return {button,status,form,submit:()=>{let prevented=false;listeners.submit({preventDefault:()=>prevented=true});return prevented}};
}
test('default form is disabled and cannot submit',()=>{const x=load({enquiriesEnabled:false});assert.equal(x.button.disabled,true);assert.equal(x.submit(),true);assert.equal(x.form.action,undefined)});
test('complete settings enable only the Formspree endpoint',()=>{const x=load(complete);assert.equal(x.button.disabled,false);assert.equal(x.form.action,'https://formspree.io/f/test123');assert.equal(x.submit(),false);assert.equal(x.button.disabled,true);assert.match(x.status.textContent,/Submitting/)});
test('invalid form ID and incomplete privacy fail closed',()=>{for(const c of [{...complete,formspreeFormId:'https://other.test'},{...complete,privacy:{}},{...complete,enquiriesEnabled:false}]){const x=load(c);assert.equal(x.button.disabled,true);assert.equal(x.submit(),true)}});
test('invalid browser form cannot submit',()=>{assert.equal(load(complete,false).submit(),true)});
