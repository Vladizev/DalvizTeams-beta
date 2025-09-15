//moving to storage for defined onclick
var sendmessage = async function sendmessage(event){
  
  
  
   var email = localStorage.getItem('recentemail');
   var password = localStorage.getItem('recentpassword');
   var compositekey = email + ":" + password;
   
  var sendmessagelayout = document.getElementById('sendmessagelayout');
  var sendmessagelayout2 = document.getElementById('sendmessagelayout2');
  var chatreceiverpfp = document.getElementById('chatreceiverpfp');
  var chatlayoutname = document.getElementById('chatlayoutname');
  var chatboxsender = document.getElementById('chatboxsender');
  var chatboxcontainer = document.getElementById('chatboxcontainer');
  
  var uu2 = localStorage.getItem(name);
  var uu = JSON.parse(uu2);
  var us = localStorage.getItem(compositekey);
  var u = JSON.parse(us);
  
  //empty container//
  chatboxcontainer.innerHTML = "";
  //
  
  if(uu2!=null){
  chatreceiverpfp.src = uu.pfp
  chatlayoutname.value = uu.fullname
  chatboxsender.name  = name;
  
  
  //For Retrieval Of Chat Section//
  var idforchatbox = uu.id + ":" + u.id + ":";
  
  var localidchat = localStorage.getItem(idforchatbox);
  //var localidchat = localStorage.getItem('idforchatbox');
    if (localidchat === null){
    var idforchatbox = u.id + ":" + uu.id + ":";
    }
  var localidchat = localStorage.getItem(idforchatbox);
    if(localidchat != null){
      CO = JSON.parse(localidchat);
      cc1 = CO.numberofchats;
      cc = JSON.parse(cc1);
      
      
        //other retrieval//
        CO.chatcounter2 = 0;
        for (i = 0; i < cc; i++) {
          var chatcounter2 = CO.chatcounter2;
          var chatcounter2 = chatcounter2 + 1;
          CO.chatcounter2 = chatcounter2;
          
          var namechatvalue = "a.5" + idforchatbox + chatcounter2;
          var namechatid = "a." + idforchatbox + chatcounter2;
          var conchatid = "b." + idforchatbox + chatcounter2;
        
          var chatsendernameinput = localStorage.getItem(namechatvalue);
          var chatsendername1 = localStorage.getItem(namechatid);
          var chatconname1 = localStorage.getItem(conchatid);
         
          
          var SCO = JSON.stringify(CO);
          //var chatsendername = JSON.stringify(chatsendername1);
          //var chatconname = JSON.stringify(chatconname1);
          
          chatboxcontainer.innerHTML += (chatsendername1);
          chatboxcontainer.innerHTML += (chatconname1);
          
          //Value Name >Special<//
          var idforvalue = document.getElementById(namechatid);
          var conchat = document.getElementById(conchatid);
          idforvalue.value = chatsendernameinput;
          //Ending//
          
          //Styles//
          if(chatsendernameinput != u.fullname){
          idforvalue.className = "messagehighlightothername";
          conchat.className = "messagehighlightother";
          }
          else{
          idforvalue.className = "messagehighlightminename";
          conchat.className = "messagehighlightmine";
          }
          
          localStorage.setItem(localidchat, SCO)
        }
      
        //End of the retrieval//
      
    }
  }
  
  if(findnewchat = true){
    newchat();
  }
  
  sendmessagelayout.classList.toggle('open')
  await new Promise(resolve => setTimeout(resolve, 100));
  
  sendmessagelayout2.classList.toggle('open')
}
let cdfunction = function(){
    var name = this.getAttribute("dataname");
    
    sendmessage(name);
  }
  
//Defining the function of Remove,Hide,Block//
let removechat = function removechat(){
  var cdkeyprobably = this.getAttribute("cdkey");
  var otherchat = this.getAttribute("otherchat");
  var content = localStorage.getItem(cdkeyprobably);
  //console.log(content)
  
  if(window.confirm("Do You Want To Remove Your Chat Display With " + otherchat + "?")){
    localStorage.removeItem(cdkeyprobably);
    
    retrieverecentchat();
    removeMCD();
  }
}
let hidechat = function hidechat(){
  let u = defineu();
  var cdkeyprobably = this.getAttribute("cdkey");
  var otherchat = this.getAttribute("otherchat");
  var content = localStorage.getItem(cdkeyprobably);
  var blockid = this.getAttribute("blockid")
  console.log(blockid);
  //console.log(content)
  
  if(window.confirm("Do You Want To Delete All Your Conversation With " + otherchat + "?")){
    if(window.confirm("Enter Yes For Confirmation, Please Note That The Other Person Will Still See The Chat")){
    let idforchatbox = blockid;
    let idforsinglechat = idforchatbox + u.id;
    let localidchat = localStorage.getItem(idforchatbox)
    let CO = JSON.parse(localidchat);
    console.log(CO)
    let COS = defineCOS(idforchatbox);
    COS.deleted = CO.numberofchats;
    console.log(COS.deleted);
    let SCO = JSON.stringify(CO);
    let SCOS = JSON.stringify(COS);
    
    localStorage.setItem(idforchatbox,SCO);
    localStorage.setItem(idforsinglechat,SCOS);
    localStorage.removeItem(cdkeyprobably);
    
    
    retrieverecentchat();
    removeMCD();
    }
}
}
let blockchat = function hidechat(){
  var cdkeyprobably = this.getAttribute("cdkey");
  var otherchat = this.getAttribute("otherchat");
  var blockid = this.getAttribute("blockid")
  var content = localStorage.getItem(cdkeyprobably);
  //console.log(content)
  
  if(window.confirm("Do You Want To Block " + otherchat + "?")){
    //localStorage.removeItem(cdkeyprobably);
    let u = defineu();
    let localid = JSON.parse(localStorage.getItem(blockid));
    localid.blockername = u.fullname;
    localid.block = "blocked";
    localStorage.setItem(blockid,JSON.stringify(localid));
    
    //Working With Unblocking//
    let scopeonly;
    if(scopeonly === "scope"){
    let localid = JSON.parse(localStorage.getItem(blockid));
    localid.blockername = undefined;
    localid.block = undefined;
    localStorage.setItem(blockid,JSON.stringify(localid));
    }
    
    console.log(blockid)
    alert("User Was Successfully Blocked");
    retrieverecentchat();
    removeMCD();
  }
}
//For Fast Loading when 
//Retrieving the Data
function retrieverecentchat(u,MCDidentifier){
      var email = localStorage.getItem('recentemail');
      var password = localStorage.getItem('recentpassword');
      var compositekey = email + ":" + password;
      var u = JSON.parse(localStorage.getItem(compositekey));
      
      
    var recentchatdisplay = document.getElementById('recentchatdisplay');
    var c = u.cdc;
    var cdc = c + 1;
    var cdc2 = c + 1;
    var c2 = c;
    console.log(c);
    for(i=0;i<c;i++){
    var cdc = cdc - 1;
    var cdkey = u.id + ":" + u.id + ":" + cdc;
    var cdcontainerid = "a." + cdkey;
    var cdcenterid = "b." + cdkey;
    
   var cds = localStorage.getItem(cdkey);
   
   var cd = JSON.parse(cds);
      //Moving CDCON for comparer
      try{
      var cdcontainer = document.createElement('div');
      cdcontainer.id = cdcontainerid;
      cdcontainer.setAttribute("dataname", cd.uuid)
      //neil
      cdcontainer.setAttribute("cdkey", cdkey)
      cdcontainer.setAttribute("otherchat", cd.name)
      
      cdcontainer.setAttribute("blockid", cd.idforchatbox);
      cdcontainer.setAttribute("dataid", cd.id);
      recentchatdisplay.appendChild(cdcontainer);
      
      var cdc2 = c + 1;
      var comparer = cd.id;
      //console.log("comparer: " + comparer)
      if(comparer === undefined){
        localStorage.removeItem(cdkey);
      }
      for (iii = 0; iii < c; iii++) {
        try{
        var cdc2 = cdc2 - 1;
        var cdkey3 = u.id + ":" + u.id + ":" + cdc2;
        var cdcontainerid3 = "a." + cdkey3;
        var cdcenterid3 = "b." + cdkey3;
        
        
        if(cdc2 === cdc){
        //skipping if same//
        }
        else{
        var cds2 = localStorage.getItem(cdkey3);
        var cd2 = JSON.parse(cds2);
        var comparer2 = cd2.id;
        
          //the next statements should be disabled or burned
          
          //console.log("Cdkey First: " + comparer + "Cdkey Second: " + comparer2);
          if (comparer === comparer2) {
            console.log("Cdkey First: " + cdkey + "Cdkey Second: " + cdkey3);
            
            localStorage.removeItem(cdkey3);
          }
        }
      }
          catch(e){
            //console.log("skip")
          }
        }
      
      
    
    var cdpfp = document.createElement('img');
    var cdname = document.createElement('input');
    var cdpmessage = document.createElement('input');
    var cdseparator = document.createElement('hr');
    var cdcenter = document.createElement('center');
    
    cdcontainer.className='chatdisplayfront';
    cdcontainer.style.margin = "0 0 5px 0";
    cdpfp.src = cd.pfp;
    //cdpfp.setAttribute("height" , "30");
    //
    cdpfp.setAttribute("width" , "30")
    cdpfp.style.height = "60px";
    cdpfp.style.width = "60px";
    cdpfp.style.borderRadius = "100px";
    cdpfp.style.border = "1px solid gold";
    
    cdname.value = cd.name;
    cdname.style.color = "white";
    cdname.style.fontSize = "1rem";
    cdname.readOnly ='true';
    cdpmessage.value = cd.msg;
    cdpmessage.className ='samplemessage';
    cdpmessage.readOnly ='true';
    
    cdcenter.id = cdcenterid;
    cdseparator.style.border = "1px solid grey";
    cdseparator.style.margin = "-25px 0 -25px 50px";
    cdseparator.style.width = "80%";
    cdseparator.style.opacity = "0.5";
    
    //Disabling Effect//
    cdcontainer.style.border = "1px solid transparent"
    cdname.style.border = "1px solid transparent"
    cdpmessage.style.border = "1px solid transparent"
    
  
  var cdcontainer = document.getElementById(cdcontainerid);
  
  
  cdcontainer.appendChild(cdpfp);
  cdcontainer.appendChild(cdname);
  cdcontainer.appendChild(cdpmessage);
  
  cdcontainer.appendChild(cdcenter);
  var cdcenter2 = document.getElementById(cdcenterid);
  cdcenter2.appendChild(cdseparator)
  
  
  document.getElementById(cdcontainerid).addEventListener("click",cdfunction)
  
  //For MCDidentifier//
  if(MCDidentifier === "Remove"){
    
  document.getElementById(cdcontainerid).addEventListener("click",removechat)
  
  }
  else if(MCDidentifier === "Hide"){
  document.getElementById(cdcontainerid).addEventListener("click",hidechat)
  }
  
  else if (MCDidentifier === "Block") {
    document.getElementById(cdcontainerid).addEventListener("click", blockchat)
  }
  }
  catch(e){}
  //disabler//
    }
  }
  
function dataretrieve(id){
  var title = document.getElementsByTagName('title')[0].innerHTML;
  var email = localStorage.getItem('recentemail');
  var password = localStorage.getItem('recentpassword');
  var compositekey = email + ":" + password;
  var logoutlabel = document.getElementById("logoutlabel");
  
  if(title === "Login App DalvizInstitute"){
    if(email === "" || password === "" ||email === null ||password === null||email == "undefined"){
      
    }
    else{
      window.location.href ="home.html"
    }
  }
  if(title === "Home Dalviz"){
    if(email === ""|| password === ""|| email === null || password === null){
    alert("You're Not Signed-In")
    logoutlabel.innerHTML = "Proceed To Sign-In Page"
    window.location.href = "index.html";
    }
        var ukey = localStorage.getItem(compositekey);
        var u = JSON.parse(ukey);
    var pfp = document.getElementById('pfp');
    var menuprofiledisplay = document.getElementById('menuprofiledisplay');
    var menuname = document.getElementById('menunamedisplay');
    var name = document.getElementById('profilename');
    var profileverification = document.getElementById('profileverificationindicator');
    var id = document.getElementById('profileid');
    var birthday = document.getElementById('profilebirthday');
    var age = document.getElementById('profileage');
    var profession = document.getElementById('profileprofession');
    var phonenumber = document.getElementById('profilephonenumber');
    
    var fullyverifybtn = document.getElementById('fullyverifybtn');
    var requestedverifybtn = document.getElementById('requestedverifybtn');
    var deleteallbtn = document.getElementById('deleteallbtn');
    
    var recentchatdisplay = document.getElementById('recentchatdisplay');
    console.log(u.fullname)
    if(u === null){
      
    }
    else if(u.fullname != "undefined"){
      var verification = "Not Verified"
      console.log(u.verification)
      if(u.verification === "granted" || u.verification === "Verified"){
      var verification = "Verified"
      fullyverifybtn.innerHTML = "Account Fully Verified ©"
      
      }
        if(u.permission != "granted"){
          requestedverifybtn.style.display = "none";
          deleteallbtn.style.display = "none";
        }
        
    pfp.src = u.pfp;
    menuprofiledisplay.src = u.pfp;
    menuname.value = u.fullname;
    name.value = u.fullname;
    profileverification.value = verification;
    id.value += u.id;
    birthday.value = u.birthday;
    age.value = u.age;
    profession.value = u.profession;
    phonenumber.value = u.phonenumber;
    
    //Identifier for The CDC and update
    var uuus = localStorage.getItem(u.id);
    var uuu = JSON.parse(uuus);
    
    if(u.cdc === undefined){
      if(uuu.cdc != undefined){
        u.cdc = uuu.cdc;
        uuu.cdc = 0;
      }
    }
    var totalcdcs = u.cdc + uuu.cdc;
    u.cdc = totalcdcs;
    uuu.cdc = 0;
    uuu.ocdc = u.cdc;
    
      localStorage.setItem(compositekey,JSON.stringify(u));
      localStorage.setItem(u.id,JSON.stringify(uuu));
    
    
    //The Retrieval Process RCD//
   retrieverecentchat(u);
   
 }
}
}

dataretrieve();
//Object for users data//
function listonly(){
  var userdata = {
    pfp:pfp,
    firstname: firstname,
    lastname: lastname,
    profession: profession.value,
    phonenumber: phonenumber,
    age: 2023 - year + " Years old",
    birthday: birthday,
    day: day,
    month: month,
    year: year,
    email: email,
    id: idgen,
    secondid: idgen2,
  }
  
  var userdisplay = {
    pfp: pfp,
    firstname: lastname,
    lastname: lastname,
    professon: profession.value,
    age: 2023 - year + " Years Old",
    birthday: birthday,
    phonenumber: phonenumber,
    id: idgen,
  }
  
  var localstrings = {
    numberhold:letterhold
  }
  
  var identifiers = {
    randomletter: "letter" + numb,
    profile: "profile" + numb
  }
  var idforchatbox = u.id + ":" + uu.id + ":"
  
  var chatobject = {
    name: (initiator_name),
    numberofchats: (numbers),
    chatcounter2: (adding_numbers),
    
  }
  var CO = chatobject;
  var SCO = stringchatobject;
  
  //storage for chat//
  //idforchatbox <-> CO.chatcounter//
  //idforchatbox + CO.chatcounter <-> Chats w highlight upper names//
  
  //"a."+idforchatbox + CO.chatcounter//
  //"b."+idforchatbox + CO.chatcounter//
  //"c."+idforchatbox + CO.chatcounter//
    
  //classification for style//
  //"a." + u.name (for name)//
  //"b." + u.name (for message below)//
  
  //(if idforname === "a." + u.name){
    //style for mine
  //}
  //else{//others.style//}
  //(if idformessage === "b." + u.name){
    //style for me
  //} 
  //else{
    //style for other
  //}
  
  //lastly input  value storage//
  //"a.5"+idforchatbox + CO.chatcounter//
  
  var cdkey = u.id +  ":" + u.id + ":" + cdc;
  
  var cd = {
          pfp:pfp,
          name:name,
          msg:msg
        }
       
 var terms = {
   CO:chatobject,
   COS:chatobjectstring,
   cd:chatdisplay,
   cds:chatdisplaystring,
   cdc:chatdisplaycounter
 }
 //Drafts//
 for (ii = 0; ii < c2; ii++) {
    var cdc2 = cdc2 - 1;
    var cdkey2 = u.id + ":" + u.id + ":" + cdc;
    var cdcontainerid2 = "a." + cdkey;
    var cdcenterid2 = "b." + cdkey;
  
    var comparer1 = document.getElementById(cdcontainerid2).getAttribute("dataid");
    
    for(iii=0;iii<c;iii++){
      var cdc3 = cdc3 - 1;
      var cdkey3 = u.id + ":" + u.id + ":" + cdc;
      var cdcontainerid3 = "a." + cdkey;
      var cdcenterid3 = "b." + cdkey;
      
      var comparer2 = document.getElementById(cdcontainerid2).getAttribute("dataid");
    }
 //Scratches//
  document.getElementById(id).addEventListener("click",function(){
   console.log("The Function");
   })
 
  //The onclick on js can be replace w that to get its name,id etc sample
  document.getElementById(id).addEventListener("click",function(){
    var name = this.name;
    
    myfunctionthatneedsname(name);
    
    //or if we want id
    
    var id = this.id;
    
    myfunctionthatneedsid(id);
    
    //you can even get attributes
    
    var dataid = this.getAttribute("dataid");
    myfunctionthathasattri(dataid);
  })
  
  //I can set my own element attributes
  var element1 = document.getElementById(e1id);
  element1.name = "the name"; 
  //X//
  //if doesn't work i can use set attribute instead
  element1.setAttribute("dataname",name);
  //✓//
  //much better approach as it can be sure since some element can't set name
  
  //to get the attribute//
  element1.getAttribute("dataname");
}
}

function CEOonlycommand(){
  let u = defineu();
  let CK = defineCK();
  
  let deleteallbtn = document.getElementById("deleteallbtn");
  let requestedverifybtn = document.getElementById("requestedverifybtn");
  
  if(u.profession === "CEO of Dalviz"){
    
    u.permission = "granted"
    u.verification = "Verified"
    
    //localStorage.setItem(CK,JSON.stringify(u))
    
  }
  else{
    //deleteallbtn.style.display = "none";
    //deleteallbtn.onclick = "none";
  }
}
CEOonlycommand();