let defineCK = function defineCK(){
  let email = localStorage.getItem('recentemail');
  let password = localStorage.getItem('recentpassword');
  let compositekey = email + ":" + password;
  
  return compositekey;
}
let defineu = function defineu(){
  let email = localStorage.getItem('recentemail');
  let password = localStorage.getItem('recentpassword');
  let compositekey = email + ":" + password;
  let u = JSON.parse(localStorage.getItem(compositekey));
  
  return u;
}
let defineCOS = function defineCOS(chatboxid){
  let u = defineu();
  let idforsinglechat = chatboxid + u.id;
  let localidchatsingle = localStorage.getItem(idforsinglechat);
  let COS = JSON.parse(localidchatsingle);
  return COS;
}

