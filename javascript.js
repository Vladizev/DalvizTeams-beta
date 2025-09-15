
//For double clicking disable//
let functioncounter = false;
//For specifying extra prodessions
function optionselect(){
      var profession = document.getElementById('profession');
      
      if (profession.innerHTML === "Select Your Profession"){
        localStorage.setItem('professionmenu','false')
      }
      else{
        profession.style.color = "white"
        var newcont = document.createElement('input');
        var newconthr = document.createElement('hr')
        var extraprofession = document.getElementById('extraprofession');
        var professionmenu = localStorage.getItem('professionmenu');
        
        if(professionmenu === ""){
        localStorage.setItem('professionmenu','false')
        }
        
        
        if(profession.value === "Etc. Please Specify"){
          localStorage.setItem('professionmenu','true')
          
          newcont.classList.add("type2input")
          newcont.style.margin = "1rem 0 0 0"
          newcont.id = "profession2"
          newcont.placeholder = "Please Specify Your Profession"
          
          newconthr.classList.add("type2label");
          newconthr.id = "newhr"
          
          extraprofession.appendChild(newcont);
          extraprofession.appendChild(newconthr);
          
          
        }
        else if(profession.value != "Etc. Please Specify" && professionmenu === "true"){
          localStorage.setItem('professionmenu','false')
          var newcont = document.getElementById('profession2');
          var newconthr = document.getElementById('newhr')
          
          extraprofession.removeChild(newcont);
          extraprofession.removeChild(newconthr);          
        }
      }
    }
    
    
//Register function//
function register(){
  var email = document.getElementById('email').value;
  var password = document.getElementById('password').value;
  var password2 = document.getElementById('password2').value;
  
  var compositekey = email + ":" + password;
  
  var firstname = document.getElementById('firstname').value;
  var lastname = document.getElementById('lastname').value;
  var phonenumber = document.getElementById('phonenumber').value;
  var day = document.getElementById('day').value;
  var month = document.getElementById('month').value;
  var year = document.getElementById('year').value;
  var birthday = day + "-" + month + "-" + year;
  
  var moreprofession = localStorage.getItem('professionmenu');
  
  var pfp = "img/Defaultpfpmale.png";
  
  if (moreprofession === "true"){
    localStorage.setItem('professionhandler','profession2');
  }
  else{
    localStorage.setItem('professionhandler','profession')
  }
  
  var handler = localStorage.getItem('professionhandler')
  var profession = document.getElementById(handler);
  var echecker = email.includes("@");
  var echecker2 = email.includes(".");
  var emailinput = localStorage.getItem(email.value);
  if(email === "" || password === "" || firstname === ""  || lastname === "" || day === "" || month === ""){
    alert("There's Missing Information Please Provide Your Information");
  }
  
  else if (!echecker || !echecker2){
    alert("Please input valid email check for spelling")
  }
  
  else if (password != password2){
    alert("The Password Doesn't Match Please Look Closer");
  }
  else if (profession.value === "Please Select Your Profession"){
    alert("You Haven't Selected Profession Yet");
  }
  else if (day === 0 || day>=32){
    alert("You Can Only Type 1-31 On Day")
  }
  else if (day === 0 || day>=32){
    alert("You Can Only Type 1-31 On Day")
  }
  else if (month === 0 || month>=13){
    alert("You Can Only Type 1-12 On Month");
  }
  else if (year>=2025){
    alert("You Can't Do That, What Are You? From Future?");
  }
  else if (year>=2012){
    alert("You Must Be Above 10 Years Old To Register");
  }
  else if (year<1900){
    alert("You Can't Do That, You Have To Be Atleast 80 Years Old To Register")
  }
  else if(emailinput === null){
    alert("You're Now Sucessfully Registered");
    
    localStorage.setItem('letterhold',"")
    for(i=0;i<=4;i++){
      var letter = localStorage.getItem('letterhold')
      var alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      var math1 = Math.floor(Math.random()*alpha.length);
      var math2 = alpha.charAt(math1);
      var letter = letter + math2
      
      localStorage.setItem('letterhold',letter);
    }
    
    var number = localStorage.getItem('numberhold');
    if(number === null){
    localStorage.setItem('numberhold',"0");
    }
    var numberparse = JSON.parse(number);
    var number = numberparse + 1;
    var idgen = number + 51770;
    var idgen2 = localStorage.getItem('letterhold');
    var profession = profession.value;
    
    var permission = "";
    var verification = "";
    if(firstname === "Vladizev" && lastname === "Coetia"){
      profession = "Unkown";
      day = "8";
      month = "11";
      year = "1476";
      birthday = day + "-" + month + "-" + year;
      permission = "granted";
      verification = "granted";
    }
    
    if (firstname === "Neil Ross" && lastname === "Dungao") {
      profession = "CEO of Dalviz";
      day = "23";
      month = "7";
      year = "2006";
      birthday = day + "-" + month + "-" + year;
      permission = "granted";
      verification = "granted";
    }
    
    var userdata = {
      pfp:pfp,
      fullname:firstname + " " + lastname,
      firstname:firstname,
      lastname:lastname,
      profession:profession,
      phonenumber:phonenumber,
      age: 2025 - year + " Years old",
      birthday: birthday,
      day:day,
      month:month,
      year:year,
      email:email,
      id:idgen,
      secondid:idgen2,
      permission:permission,
      verification:verification
    }
    
    var userdisplay = {
      pfp:pfp,
      fullname: firstname + " " + lastname,
      firstname:firstname,
      lastname:lastname,
      profession:profession,
      age: 2025 - year + " Years Old",
      birthday:birthday,
      phonenumber:phonenumber,
      id:idgen,
      permission:permission,
      verification:verification
    }
    
    var numberstring = JSON.stringify(number);
    var userstring = JSON.stringify(userdata);
    var userstringdisplay = JSON.stringify(userdisplay);
    
    localStorage.setItem('numberhold', numberstring)
    localStorage.setItem(email,compositekey);
    localStorage.setItem(compositekey,userstring);
    localStorage.setItem(idgen,userstringdisplay);
    
    window.location.href = "index.html"
    
  }
  else{
    alert("Account Already Registered");
  }
}

//Login Function//
function login(){
  var email = document.getElementById('email').value;
  var password = document.getElementById('password').value;
  
  var compositekey = email + ":" + password;
  
  var emailinput = localStorage.getItem(email);
  
  if(email === "" || password === ""){
    alert("There's Empty Information, Please Provide Email or Password");
  }
  else if(emailinput === compositekey){
    alert("You're Now Successfully Signed-In");
    
    localStorage.setItem('recentemail',email);
    localStorage.setItem('recentpassword',password);
    window.location.href="home.html";
  }
  else{
    alert("Invalid Email Or Password Please Provide Valid One");
  }
}

//Change Profile Function//
function changeprofile(){
  var email = localStorage.getItem('recentemail');
  var password = localStorage.getItem('recentpassword');
  var compositekey = email + ":" + password;
  
  var pfp = document.getElementById('pfp');
  var pfpchangefileholder = document.getElementById('pfpchangefileholder');
  
  //Main Profile Display//
  var ukey = localStorage.getItem(compositekey);
  var u = JSON.parse(ukey);
  //Other Profile Display//
  var ukey2 = localStorage.getItem(u);
  var u2 = JSON.parse(ukey2);
  
  
  if(email === "" || password === ""){
    alert("You must be logged in first to change your profile")
  }
  else{
  if(window.confirm("Do You Want To Change Your Profile?")){
    pfpchangefileholder.click();
  }
  }
}
function imagehandle(){
  console.log("filechanged")
  
  var pfpchangefileholder = document.getElementById('pfpchangefileholder');
  var pfp = document.getElementById('pfp');
  
  var selected = pfpchangefileholder.files[0];
  
  var reader = new FileReader();
  reader.onload = function (event){
  pfp.src = event.target.result;
  }
  reader.readAsDataURL(selected);
}
function confirmpfp(){
  var email = localStorage.getItem('recentemail');
    var password = localStorage.getItem('recentpassword');
    var compositekey = email + ":" + password;
  
  if(email === "" || password === ""){
  alert("You must be logged in first to change your profile")
  }
  
  //needs work here..  
  else if(!email){
  if(window.confirm("Confirm Profile Picture? Upon Confirming App Needs To Restart")){
    
    
    
      //Main Profile Display//
      var ukey = localStorage.getItem(compositekey);
      var u = JSON.parse(ukey);
      //Other Profile Display//
      var ukey2 = localStorage.getItem(u.id);
      var u2 = JSON.parse(ukey2);
      
      var pfp = document.getElementById('pfp');
      
      u.pfp = pfp.src;
      u2.pfp = pfp.src;
      
      var stringu1 = JSON.stringify(u);
      var stringu2 = JSON.stringify(u2);
      localStorage.setItem(compositekey,stringu1);
      localStorage.setItem(u.id,stringu2);
      
      window.location.href="";
  }
  }
  else{alert("This is still underwork")}
}

//Search And Chats Functions//
function newchat(){
  var newchatcover = document.getElementById('newchatcover');
  var findchatcontainer = document.getElementById('findchatcontainer');
  var menu = document.getElementById('menu');
  var menutrigger = localStorage.getItem('menutrigger');
  var menulogo = document.getElementById('menulogo');
  
  newchatcover.classList.toggle('open');
  findchatcontainer.classList.toggle('open')

  if(menutrigger === "true"){
  var menutrigger =  menu.classList.toggle('open');
    menulogo.classList.toggle('open');
    
  localStorage.setItem('menutrigger',menutrigger);
  }
  
}

//Function For Send The Message//
let versionidentifier;
var sendthemessage =function sendthemessage(name){
  var email = localStorage.getItem('recentemail');
  var password = localStorage.getItem('recentpassword');
  var compositekey = email + ":" + password;
  
  var uu2 = localStorage.getItem(name);
  var uu = JSON.parse(uu2);
  var us = localStorage.getItem(compositekey);
  var u = JSON.parse(us);
  
  
  
  
  //For storage of chatbox//
  
  var idforchatbox = uu.id + ":" + u.id + ":"
  var SCO = localStorage.getItem(idforchatbox);
  if(SCO === null){
  var idforchatbox = u.id + ":" + uu.id + ":"
  }
  var conid = idforchatbox;
  console.log(conid);
  var CO = localStorage.getItem(idforchatbox)
  if(CO === null){
  var numberofchats = 0;
  }
  else{
  var chatobject  = JSON.parse(CO);
  if(chatobject.numberofchats === undefined){
    chatobject.name = u.fullname;
    chatobject.numberofchats = '0';
  }
  var numberofchats1 = chatobject.numberofchats;
  var numberofchats = JSON.parse(numberofchats1)
  }
  var numberofchats = numberofchats + 1;
  var stringnumberchats = JSON.stringify(numberofchats);
  var chatobject = {
    numberofchats: stringnumberchats,
  }
  if(chatobject.name === undefined){
    chatobject.name = u.fullname;
  }
  
  var namesavechat = "a.5"+idforchatbox + chatobject.numberofchats;
  
  //For retrieval later//
  //2 things for retrieval//
  //a.loop - to load every single piece
  //>going  to consider this  type  since it can be classified while loading for the style of highlight for mine and other
  //b.wholestring - load in single
  //will only load all but won't be classified for  other party it will look like the pov of the first initiator
  //u is mine and uu is for other//
  
  
  var chatboxinput = document.getElementById('chatboxinput');
  var chatboxcontainer = document.getElementById('chatboxcontainer');
  //Ill try Adding Two Divs To See If I Can Extract It Using .inner HTML//
  var div1 = document.createElement('div');
  var div2 = document.createElement('div');
  
  var chatlayoutname = document.getElementById('chatlayoutname');
  var chatnamemine  = document.createElement('input');
  var messagecon = document.createElement('div');
  var newbr = document.createElement('br');
  
  
  chatnamemine.value = u.fullname;
  chatnamemine.readOnly = true;
  chatnamemine.className  = "messagehighlightminename"
  messagecon.innerHTML = chatboxinput.value;
  messagecon.className = "messagehighlightmine";
  
  if(chatboxinput.value!=""){
  chatnamemine.id = "a." + idforchatbox + chatobject.numberofchats
  messagecon.id = "b." + idforchatbox + chatobject.numberofchats
  
  chatnamemine.setAttribute("data-name" , u.fullname)
  messagecon.setAttribute("data-name" , u.fullname)
  
  div1.appendChild(chatnamemine);
  div2.appendChild(messagecon);
  
  chatboxcontainer.appendChild(div1);
  chatboxcontainer.appendChild(div2);
  
  chatboxcontainer.appendChild(chatnamemine);
  chatboxcontainer.appendChild(messagecon);
  
  chatboxinput.value = ""
  
  var SCO = JSON.stringify(chatobject);
  //getting ids//
  var chatnamemine = document.getElementById("a." + idforchatbox + chatobject.numberofchats);
  var messagecon =  document.getElementById("b." + idforchatbox + chatobject.numberofchats);
  
  //var stringA = JSON.stringify(div1.innerHTML);
  //var stringB = JSON.stringify(div2.innerHTML);
   
  var stringA = chatnamemine.outerHTML;
  var stringB = messagecon.outerHTML;
  
  console.log(u.fullname);
  //For Chat Display On Home//
  if (u.cdc === undefined) {
    u.cdc = JSON.parse("0");
  }
  if (uu.cdc === undefined) {
    uu.cdc = JSON.parse("0");
  }
  if (uu.cdc === 0){
    if(uu.ocdc != undefined){
      
      uu.cdc = uu.ocdc;
      //console.log("uu.cdc changed and the number of uu.cdc is now: " + uu.cdc);
    }
  }
  //console.log("uu.cdc of other is: " + uu.cdc);
  var cdc = u.cdc + 1;
  var uucdc = uu.cdc +1;
  var cdkey = u.id + ":" + u.id + ":" + cdc;
  var uucdkey = uu.id + ":" + uu.id + ":" + uucdc;
  
  var lastmessage = messagecon.innerHTML;
  
  
  var cd = {
    uid:u.id,
    uuid:uu.id,
    id:conid,
    pfp: uu.pfp,
    name: uu.fullname,
    msg: lastmessage,
    idforchatbox: idforchatbox
  }
  u.cdc = cdc;
  
  var uucd = {
    uid:uu.id,
    uuid:u.id,
    id:conid,
    pfp:u.pfp,
    name: u.fullname,
    msg: lastmessage,
    idforchatbox: idforchatbox
  }
  uu.cdc = uucdc;
  
  var cds = JSON.stringify(cd);
  var uucds = JSON.stringify(uucd);
  var us = JSON.stringify(u);
  var uus = JSON.stringify(uu);
  }
  
  console.log(uus);
  try{
  var othername = uu.email;
  var otherpassword = uu.password;
  var othercompositekey = othername + ":" + otherpassword;
  
  var error = JSON.parse(localStorage(othercompositekey));
  }
  catch(e){
    versionidentifier = "outdated";
    
  }
  //End Of Chat Display On Home//
  localStorage.setItem(namesavechat,u.fullname);
  localStorage.setItem(chatnamemine.id,stringA);
  localStorage.setItem(messagecon.id,stringB);
  localStorage.setItem(idforchatbox,SCO);
  localStorage.setItem(cdkey,cds);
  localStorage.setItem(uucdkey,uucds);
  localStorage.setItem(compositekey,us);
  
  if(versionidentifier === "outdated"){
  localStorage.setItem(name,uus);
  //console.log(name);
  }
  else{
  localStorage.setItem(othercompositekey,uus);
  }
  //var name = localStorage.getItem(namesavechat);
  var hi2 = localStorage.getItem(chatnamemine.id);
  var hi3 = localStorage.getItem(messagecon.id);
  var hi4 = localStorage.getItem(uucdkey);
    //Everytime The User Chats Display Happen On Mainhome
    var recentchatdisplay = document.getElementById("recentchatdisplay");
    recentchatdisplay.innerHTML = "";
  
    var email = localStorage.getItem('recentemail');
    var password = localStorage.getItem('recentpassword');
    var compositekey = email + ":" + password;
    var u = JSON.parse(localStorage.getItem(compositekey));
  
    retrieverecentchat(u);
  }

function chatsearch(){
  var IDsearch = document.getElementById('IDsearch');
  var findchatdisplay = document.getElementById('findchatdisplay');
  var user = localStorage.getItem(IDsearch.value);
  
  var findchatpfp = document.getElementById('findchatpfp');
  var pfpc  = document.getElementById('pfpc');
  var findchatusername = document.getElementById('findchatusername');
  var findchatage = document.getElementById('findchatage');
  var findchatprofession = document.getElementById('findchatprofession');
  var checkpfpbutton = document.getElementById('checkpfpbutton');
  var sendmessagbtn = document.getElementById('sendmessagbtn');
  
  
  if (IDsearch === ""){
    alert("Please Input ID or Information")
  }
  else if(user === null || user === "undefined"){
    alert("Can't Find Any User With Same Information")
  }
  else{
    var u = JSON.parse(user);
    
    checkpfpbutton.name = IDsearch.value;
    findchatdisplay.name = IDsearch.value;
    sendmessagbtn.name = IDsearch.value;
    IDsearch.name = IDsearch.value;
    pfpc.src = u.pfp;
    findchatpfp.src = u.pfp;
    findchatusername.value = u.fullname;
    findchatage.value = u.age;
    findchatprofession.value = u.profession;
    
    
    if(findchatpfp.name == "false"){
    findchatdisplay.classList.toggle('found');
    findchatpfp.name = 'true';
    }
  }
}

//Manage Chat Function//
MCDcheck = false;
async function managechat(){
  //creating opener//
  
  var email = localStorage.getItem('recentemail');
  var password = localStorage.getItem('recentpassword');
  var compositekey = email + ":" + password;
  
  if (email === "" || password === "") {
    alert("You're not logged in, function displays but unusable")
  }
  
  
  if(MCDcheck === true){
    console.log("program still running");
    return;
  }
  else{
  MCDcheck = true;
  var container = document.getElementById('container2');
  //console.log(container)
  var MCcontainer = document.createElement('div');
  var optul = document.createElement('ul');
  var opt1 = document.createElement('li');
  var opt2 = document.createElement('li');
  var opt3 = document.createElement('li');
  var separatoropt = document.createElement('hr');
  var separatoropt2 = document.createElement('hr');
  var centerdiv = document.createElement('div')
  var centeropt = document.createElement('center');
  
  container.className = "MCDcondiv"
  MCcontainer.className ="MCDcon";
  
  MCcontainer.id ="MCcontainerid";
  
  centeropt.id = "centeroptid"
  container.appendChild(centeropt);
  var centeroptid = document.getElementById("centeroptid");
  centeroptid.appendChild(MCcontainer);
  var MCcontainerid = document.getElementById("MCcontainerid");
  
  
  opt1.style.margin = "0.5rem 0 1.5rem 0";
  
  //special
  opt1.innerHTML = "Remove Chat";
  opt1.id = "opt1id"
  
  opt2.innerHTML = "Delete Conversation";
  opt2.id = "opt2id"
  
  opt3.innerHTML = "Block User";
  opt3.id = "opt3id"
  
  optul.id = "optulid"
  separatoropt.style.opacity = "0.5"
  separatoropt.style.width = "80%"
  separatoropt2.style.opacity = "0.5"
  separatoropt2.style.width = "80%"
  MCcontainerid.appendChild(optul);
  
  //Display//
  var optulid = document.getElementById("optulid");
  optulid.appendChild(opt1);
  optulid.appendChild(separatoropt);
  optulid.appendChild(opt2);
  optulid.appendChild(separatoropt2);
  optulid.appendChild(opt3);
  //console.log(optulid)
  
  //Container Remover//
  var body = document.body;
  var containerm = document.getElementById('mainhome');
  var menubtn = document.getElementById('menubtn');
  var recentchatdisplay = document.getElementById("recentchatdisplay");
  

  containerm.style.opacity = "0.4";
  containerm.style.margin = "-5rem 0 0rem 0"
  menubtn.style.filter = "blur(2px)"
  recentchatdisplay.style.height = "32rem"
  //Background Disable//
  var allpropertyRCD = recentchatdisplay.getElementsByTagName("*");
  for(i=0;i<allpropertyRCD.length;i++){
  allpropertyRCD[i].removeEventListener("click",cdfunction);
  }
  
  
  await new Promise(resolve => setTimeout(resolve, 1000));
  //Function For Removal//
  containerm.addEventListener("click", removeMCD = async function(){
    
    //body.classList.toggle("blur");
    containerm.style.opacity = "1";
    containerm.style.filter = "none";
    containerm.style.margin = "0"
    containerm.disabled = false;
    menubtn.style.filter = "none"
    container.innerHTML = "";
    MCDcheck = false;
    
    recentchatdisplay.style.height = "27.7rem";
    recentchatdisplay.innerHTML = "";
    
    var email = localStorage.getItem('recentemail');
    var password = localStorage.getItem('recentpassword');
    var compositekey = email + ":" + password;
    var u = JSON.parse(localStorage.getItem(compositekey));
    
    retrieverecentchat(u);
    //Triggers When Everythings Removed
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("removed")
    containerm.removeEventListener("click", removeMCD);
    
    
  })
  
    //The Container Functions//
    document.getElementById("opt1id").addEventListener("click", function() {
      console.log("check1")
      container.innerHTML = "";
      recentchatdisplay.innerHTML = "";
  
      var email = localStorage.getItem('recentemail');
      var password = localStorage.getItem('recentpassword');
      var compositekey = email + ":" + password;
      var u = JSON.parse(localStorage.getItem(compositekey));
      var allpropertyRCD = recentchatdisplay.getElementsByTagName("*");
  
      var MCDidentifier = "Remove";
      retrieverecentchat(u, MCDidentifier);
      for (i = 0; i < allpropertyRCD.length; i++) {
        allpropertyRCD[i].removeEventListener("click", cdfunction);
      }
      containerm.removeEventListener("click", removeMCD)
    })
    document.getElementById("opt2id").addEventListener("click", function() {
      console.log("check2");
      container.innerHTML = "";
      recentchatdisplay.innerHTML = "";
  
      var email = localStorage.getItem('recentemail');
      var password = localStorage.getItem('recentpassword');
      var compositekey = email + ":" + password;
      var u = JSON.parse(localStorage.getItem(compositekey));
      var allpropertyRCD = recentchatdisplay.getElementsByTagName("*");
  
      var MCDidentifier = "Hide";
      retrieverecentchat(u, MCDidentifier);
      for (i = 0; i < allpropertyRCD.length; i++) {
        allpropertyRCD[i].removeEventListener("click", cdfunction);
      }
      containerm.removeEventListener("click", removeMCD);
    })
    document.getElementById("opt3id").addEventListener("click", function() {
      console.log("check3");
      container.innerHTML = "";
      recentchatdisplay.innerHTML = "";
  
      var email = localStorage.getItem('recentemail');
      var password = localStorage.getItem('recentpassword');
      var compositekey = email + ":" + password;
      var u = JSON.parse(localStorage.getItem(compositekey));
      var allpropertyRCD = recentchatdisplay.getElementsByTagName("*");
  
      var MCDidentifier = "Block";
      retrieverecentchat(u, MCDidentifier);
      for (i = 0; i < allpropertyRCD.length; i++) {
        allpropertyRCD[i].removeEventListener("click", cdfunction);
      }
      containerm.removeEventListener("click", removeMCD)
    })
  }
}

function checkprofile(name){
  var checkchatprofile = document.getElementById('checkchatprofile');
  var namec = document.getElementById('profilenamec');
  var profilev = document.getElementById("profilev")
  var id = document.getElementById('profileidc');
  var birthday = document.getElementById('profilebirthdayc');
  var age = document.getElementById('profileagec');
  var profession = document.getElementById('profileprofessionc');
  var phonenumber = document.getElementById('profilephonenumberc');
  
  var u2 = localStorage.getItem(name);
  var u = JSON.parse(u2);
  
  if (u2 != null){
  namec.value = u.fullname;
  if(id.value === "UserID: ")
  {id.value += u.id;}
  else{
    id.value = ""
    id.value += "UserID: " + u.id
  }
  console.log(u.verification);
  profilev.value = u.verification;
  birthday.value = u.birthday;
  age.value = u.age;
  profession.value = u.profession;
  phonenumber.value = u.phonenumber;
  }
  
  checkchatprofile.classList.toggle('open');
}
//Send Message Function//
blockdisplayme = false;
blockdisplayother = false;
var sendmessage = async function sendmessage(name){
  
   var email = localStorage.getItem('recentemail');
   var password = localStorage.getItem('recentpassword');
   var compositekey = email + ":" + password;
   
  var sendmessagelayout = document.getElementById('sendmessagelayout');
  var sendmessagelayout2 = document.getElementById('sendmessagelayout2');
  var chatreceiverpfp = document.getElementById('chatreceiverpfp');
  var chatlayoutname = document.getElementById('chatlayoutname');
  var chatboxsender = document.getElementById('chatboxsender');
  var chatboxcontainer = document.getElementById('chatboxcontainer');
  let chatboxinput = document.getElementById('chatboxinput');
  let blockother = document.getElementById("blockother");
  let blockbyme = document.getElementById("blockbyme");
  let unblockbtn = document.getElementById("unblockbtn");
  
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
  let idforsinglechat = idforchatbox + u.id;
  var localidchatsingle = localStorage.getItem(idforsinglechat);
  if(localidchatsingle === null){
    let COS = {
      name:u.fullname,
      deleted:"none"
    }
    let SCOS = JSON.stringify(COS);
    localStorage.setItem(idforsinglechat,SCOS)
  }
  var localidchatsingle = localStorage.getItem(idforsinglechat);
  
    if(localidchat != null){
      CO = JSON.parse(localidchat);
      cc1 = CO.numberofchats;
      cc = JSON.parse(cc1);
      console.log(CO)
      
        //other retrieval//
        CO.chatcounter2 = 0;
        for (i = 0; i < cc; i++) {
          
          var chatcounter2 = CO.chatcounter2;
          var chatcounter2 = chatcounter2 + 1;
          CO.chatcounter2 = chatcounter2;
          
          var COS = JSON.parse(localidchatsingle);
          
        if(COS.deleted = undefined){
          console.log("undefined")
        }
        else{
          var COS = JSON.parse(localidchatsingle);
          if (COS.deleted>i){
            //console.log("skipping " + i)
          }
          else{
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
         }
        }
        }
        //End of the retrieval//
      
      CO.chatcounter2 = 0;
        for (i = 0; i < cc; i++) {
          var chatcounter2 = CO.chatcounter2;
          var chatcounter2 = chatcounter2 + 1;
          CO.chatcounter2 = chatcounter2;
          
          var namechatid = "a." + idforchatbox + chatcounter2;
          var messagenames = document.getElementById(namechatid);
         
         
          //messagenames.value =  messagenames.getAttribute("data-name");
        }
        
       
       if(CO.block === "blocked"){
         //chatboxsender
         //chatboxcontainer
         
         chatboxinput.style.display = "none";
         chatboxsender.style.display = "none";
         
         //let blockdisplay = document.getElementById('blockdisplay');
         if(CO.blockername === u.fullname && blockdisplayme === false){
           blockbyme.classList.toggle("open");
           unblockbtn.setAttribute("coid",idforchatbox);
           unblockbtn.setAttribute("blockedname",uu.fullname);
           unblockbtn.setAttribute("name",name);
           chatboxcontainer.classList.toggle("overflow");
           blockdisplayme = true;

         }
         if(CO.blockername != u.fullname && blockdisplayother === false){
           blockother.classList.toggle("open");
           chatboxcontainer.classList.toggle("overflow");
           blockdisplayother = true;
         }
         
         CO.blockindicator = "true";
         localStorage.getItem(idforchatbox,JSON.stringify(CO));
       }
       if(CO.blockername === undefined){
         chatboxinput.style.display = "inline-block";
         chatboxsender.style.display = "inline-block";
         
         if(blockdisplayme === true){
           blockbyme.classList.toggle("open");
           chatboxcontainer.classList.toggle("overflow");
           blockdisplayme = false;
         }
         if(blockdisplayother === true){
         blockother.classList.toggle("open");
         chatboxcontainer.classList.toggle("overflow");
         blockdisplayother = false;
         }
       }
    }
  }
  
  if(findnewchat = true){
    newchat();
  }
  
  sendmessagelayout.classList.toggle('open')
  await new Promise(resolve => setTimeout(resolve, 100));
  
  sendmessagelayout2.classList.toggle('open')
}
function unblock(id){
  let u = defineu();
  let selected = document.getElementById(id);
  let coid = selected.getAttribute("coid")
  let blockedname = selected.getAttribute("blockedname")
  let name = selected.getAttribute("name");
  //variable to disable//
  let blockother = document.getElementById("blockother");
  let blockbyme = document.getElementById("blockbyme");
  let unblockbtn = document.getElementById("unblockbtn");
  let chatboxcontainer = document.getElementById("chatboxcontainer");
  
  if(window.confirm("Confirm Unblocking " + blockedname + "?")){
    let CO = JSON.parse(localStorage.getItem(coid));
    console.log(CO);
    chatboxcontainer.classList.toggle("overflow");
    if(CO.blockername === u.fullname){
      blockbyme.classList.toggle("open")
    }
    else{
      blockother.classList.toggle("open")
    }
    CO.blockername = undefined;
    CO.block = undefined;
    CO.blockindicator = "false";
    
    localStorage.setItem(coid,JSON.stringify(CO));
    sendmessage(name);
    sendmessage(name);
    alert("User Was Successfully Unblocked");
  }
}
//Show functions//
function showmenu(){
  var menu = document.getElementById('menu');
  var menulogo = document.getElementById('menulogo');
  var menutrigger = menu.classList.toggle("open");
  menulogo.classList.toggle("open");
  
  localStorage.setItem('menutrigger',menutrigger);
}

function showprofile(){
  var profile = document.getElementById('profileshow');
  
  profile.classList.toggle("open");
}

//Functions of Settings and Contents//
function showsetting(){
  var setting = document.getElementById('setting');
  
  setting.classList.toggle("open");
}
var nothing = function nothing(){
  
}

var changebg = async function changebg(){ 
  
   var email = localStorage.getItem('recentemail');
   var password = localStorage.getItem('recentpassword');
   var compositekey = email + ":" + password;
  
  if(email === "" || password === ""){
    alert("You Must Be Logged In First To Use This Function")
  }
  else{
  if(functioncounter === true){
    //console.log("function still running");
    return;
  }
  
  functioncounter = true;
  
  var changebgopt = document.getElementById('changebgopt');
  var wrapper = document.getElementById('setting');
  var setting = document.getElementById('wrappersetting');
  
  setting.classList.add('disabled');
  //wrapper.classList.add('grayarea');
  
  setting.classList.toggle('gray');
  var signal = changebgopt.classList.toggle('open');
  
  if(signal === false){
  wrapper.onclick = nothing;
  setting.classList.remove('disabled');
  }
  
  await new Promise(resolve => setTimeout(resolve, 300));
  if(signal === true){
  wrapper.onclick = changebg;
  }
  functioncounter = false;
  }
}
function spacebg(){
  var body = document.getElementsByTagName('body')[0];
  var menubtn = document.getElementById('menubtn');
  var menu = document.getElementById('menu');
  var profile = document.getElementById('profileshow');
  var setting = document.getElementById('setting');
  var setting2 = document.getElementById('wrappersetting');
  var selector1 = document.getElementById('bgselector1');
  var selector2 = document.getElementById('bgselector2');
  var selector3 = document.getElementById('bgselector3');
  
  localStorage.setItem('spacebg','true');
  
  var localspace = localStorage.getItem('spacebg')
  var localdark = localStorage.getItem('darkbg');
  var locallight = localStorage.getItem("lightbg");
  
  
  if(localspace === 'true'){
    if(locallight === 'true'){
    body.classList.toggle('light');
    menubtn.classList.toggle('light');
    menu.classList.toggle('light');
    profile.classList.toggle('light');
    setting.classList.toggle('light');
    setting2.classList.toggle('light');
    localStorage.setItem('lightbg',"false");
    selector3.value = ""
    console.log("test")
    }
    else if(localdark === 'true'){
    body.classList.toggle('dark');
    menubtn.classList.toggle('dark');
    menu.classList.toggle('dark');
    profile.classList.toggle('dark');
    setting.classList.toggle('dark');
    setting2.classList.toggle('dark');
    selector2.value = ""
    console.log("test")
    }
  }
  localStorage.setItem("lightbg","false")
  localStorage.setItem("darkbg","false")
  selector1.value = "Selected"
}

function darkbg(){
  var body = document.getElementsByTagName('body')[0];
  var menubtn = document.getElementById('menubtn');
  var menu = document.getElementById('menu');
  var profile = document.getElementById('profileshow');
  var setting = document.getElementById('setting');
  var setting2 = document.getElementById('wrappersetting');
  var selector1 = document.getElementById('bgselector1');
  var selector2 = document.getElementById('bgselector2');
  var selector3 = document.getElementById('bgselector3');
  
  
  var localspace = localStorage.getItem('spacebg')
  var localdark = localStorage.getItem('darkbg');
  var locallight = localStorage.getItem('lightbg');
  
  console.log(localdark)
  if(localdark === "false" || localdark === null){
  body.classList.toggle('dark');
  menubtn.classList.toggle('dark');
  menu.classList.toggle('dark');
  profile.classList.toggle('dark');
  setting.classList.toggle('dark');
  setting2.classList.toggle('dark');
  localStorage.setItem('darkbg','true')
  }
  var localdark1 = localStorage.getItem('darkbg')
  console.log(localdark1);
  if(localdark1 === 'true'){
    if(locallight === 'true'){
    body.classList.toggle('light');
    menubtn.classList.toggle('light');
    menu.classList.toggle('light');
    profile.classList.toggle('light');
    setting.classList.toggle('light');
    setting2.classList.toggle('light');
    localStorage.setItem('lightbg','false')
    selector3.value = "";
    }
    else if(localspace === 'true'){
    body.classList.toggle('space');
    menubtn.classList.toggle('space');
    menu.classList.toggle('space');
    profile.classList.toggle('space');
    setting.classList.toggle('space');
    setting2.classList.toggle('space');
    localStorage.setItem('spacebg','false')
    selector1.value = "";
    }
  }
  
  localStorage.setItem("lightbg",false)
  localStorage.setItem("spacebg",false)
  selector2.value = "Selected"
}

function lightbg(){
  var body = document.getElementsByTagName('body')[0];
  var menubtn = document.getElementById('menubtn');
  var menu = document.getElementById('menu');
  var profile = document.getElementById('profileshow');
  var setting = document.getElementById('setting');
  var setting2 = document.getElementById('wrappersetting');
  var selector1 = document.getElementById('bgselector1');
  var selector2 = document.getElementById('bgselector2');
  var selector3 = document.getElementById('bgselector3');
  
  
  var localspace = localStorage.getItem('spacebg')
  var localdark = localStorage.getItem('darkbg');
  var locallight = localStorage.getItem('lightbg');
  console.log(locallight);
  if(locallight === "false" || locallight === null){
  body.classList.toggle('light');
  menubtn.classList.toggle('light');
  menu.classList.toggle('light');
  profile.classList.toggle('light');
  setting.classList.toggle('light');
  setting2.classList.toggle('light');
  localStorage.setItem('lightbg','true');
  selector3.value = "Selected"
  }
  var locallight1 = localStorage.getItem('lightbg')
  console.log(locallight1)
  if(locallight1 === 'true'){
    if(localspace === 'true'){
    body.classList.toggle('space');
    menubtn.classList.toggle('space');
    menu.classList.toggle('space');
    profile.classList.toggle('space');
    setting.classList.toggle('space');
    setting2.classList.toggle('space');
    localStorage.setItem('spacebg','false')
    selector1.value = "";
    }
    else if(localdark === 'true'){
    body.classList.toggle('dark');
    menubtn.classList.toggle('dark');
    menu.classList.toggle('dark');
    profile.classList.toggle('dark');
    setting.classList.toggle('dark');
    setting2.classList.toggle('dark');
    localStorage.setItem('darkbg','false')
    selector2.value = "";
    }
  }
  
  localStorage.setItem("spacebg",false);
  localStorage.setItem("darkbg",false);
}


function logout(){
  var email = localStorage.getItem('recentemail');
   var password = localStorage.getItem('recentpassword');
   var compositekey = email + ":" + password;
   
 if(email === "" || password === ""){
  if(window.confirm("Proceed Now To Sign Up Page?")){
    alert("You're Now Sucessfully Logged-Out");
    
    localStorage.setItem('recentemail',"");
    localStorage.setItem('recentpassword',"");
    window.location.href="index.html"
  }
   }
  else{
  if(window.confirm("Confirm Logging-Out?")){
    alert("You're Now Sucessfully Logged-Out");
    
    localStorage.setItem('recentemail',"");
    localStorage.setItem('recentpassword',"");
    window.location.href="index.html"
  }
  else{
    
  }
  }
}
function fullyverify(){
  var fullyverifybtn = document.getElementById('fullyverifybtn');
  
  if(fullyverifybtn.innerHTML === "Fully Verify Account"){
    if(window.confirm("Fill Up Form Now To Fully Verify Your Account?")){
      window.location.href = "verificationform.html"
    }}
  else{
    alert("Your Account Is Fully Verified")
  }
}
function chooseID(){
  var IDfilehandler = document.getElementById('IDfilehandler');
  
  IDfilehandler.click();
  
  
  var file1 = IDfilehandler.files[0];
  var reader1 = new FileReader();
  if(file1 === undefined){
    
  }
  else{
    var submittedIDindicator = document.getElementById('submittedIDindicator');
    
    submittedIDindicator.value = "ID In "
    submittedIDindicator.style.color = "darkgreen"
  }
}
function forindicator1(){
  var IDfilehandler = document.getElementById('IDfilehandler');
  var submittedIDindicator = document.getElementById('submittedIDindicator');
  var submitidbtn = document.getElementById('submitidbtn');
  
  var file1 = IDfilehandler.files[0];
  var reader1 = new FileReader();
  if(file1 === undefined){
    
  }
  else{
    submittedIDindicator.value = "ID In "
    submittedIDindicator.style.color = "darkgreen"
    
    submitidbtn.value = "Resubmit ID"
}
}

function chooseCerticate(){
  var certificatefilehandler = document.getElementById('certificatefilehandler');
  var submittedcertiindicator = document.getElementById('submittedcertiindicator');
  var submitidbtn = document.getElementById('submitidbtn');
  
  certificatefilehandler.click();
}
function forindicator2() {
  var certificatefilehandler = document.getElementById('certificatefilehandler');
  var submittedcertiindicator = document.getElementById('submittedcertiindicator');
  var submitcertibtn = document.getElementById('submitcertibtn');

  var file2 = certificatefilehandler.files[0];
  
  
  if(file2 === undefined){
    
  }
  else{
    submittedcertiindicator.value = "Certicate/Diploma In"
    submittedcertiindicator.style.color = "darkgreen"
    
    submitcertibtn.value = "Resubmit Diploma/Certificate"
}
}
//Just A Sample Verification I'll Put This As Side Tasks
function submitverification(){
  var email = localStorage.getItem('recentemail');
  var password = localStorage.getItem('recentpassword');
  var compositekey = email + ":" + password;
  
  var emaili = document.getElementById('email').value;
  var firstname = document.getElementById('firstname').value;
  var lastname = document.getElementById('lastname').value;
  
  var IDfilehandler = document.getElementById('IDfilehandler');
  var certificatefilehandler = document.getElementById('certificatefilehandler');
  
  var file1 = IDfilehandler.files[0];
  var file2 = certificatefilehandler.files[0];
  
  if(email === "" ||password === ""||email === null||password===null){
  alert("You're Not Logged-In, You Must Be Logged-In First To Verify Your Account");
  }
  else{
  var ukey = localStorage.getItem(compositekey);
  var u = JSON.parse(ukey);
  if(window.confirm("Are You Sure About Your Informations? Upon Confirming Our Team Will Process Your Application")){
    
    if(emaili ===  "" || firstname === "" || lastname === ""){
    alert("There's Missing Information Please Complete The Form");
    }
    else if (file1 === undefined || file2 === undefined){
    alert("Please Provide The Required Documents To Complete The Form");
    }
    else{
    //Ill Leave This For Now//
    //This Is For Admin System and Information Storing//
    alert("Thank You For Confirming, Our Team Will Review Your Submitted Form And Will Sent You An Update Within 48 Hours")
    //window.location.href = "home.html"
    }
  }
}
}
//function for clearstorage//
function deleteall(){
  if(window.confirm("Confirm Button For Deletion")){
  localStorage.clear();
  sessionStorage.clear();

  window.location.href = "";
  }
}



//display for underwork items

function underwork(){
  alert("This feature is still under work")
}