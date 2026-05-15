// Object 
/*
  normal way to create obj => Person ={name:"youssef", sayOrca:fucntion(){} }
  Nested Objects
  create Metod let person = new Object();
  this Keyword

  create Object using Create method
  Another create Metod let person =  Object.create({});
  Another create Metod let person =  Object.create(user); same protoType


  Create Object using Assign method
  let fullName = Object.assign({},person1,person3,person2,{fphoneNumber:"0111 618 4471",sphoneNumber:"0115 974 67 98"});
*/

//-------------------------------- >   DOM  => (Document Object Model)   <------------------------------------
/*
  DOM
  - What Is DOM
  - DOM Selectors
  --- Find Element By ID
  --- Find Element By Tag Name
  --- Find Element By Class Name
  --- Find Element By CSS Selectors
  --- Find Element By Collection => links , forms , images , body , title
*/
/*
=========================================
  DOM [Get / Set Elements Content And Attributes]
  - innerHTML
  - textContent
  - Change Attributes Directly
  - Change Attributes With Methods
  --- getAttribute
  --- setAttribute

  Search
  - innerText
*/
/*
=========================================
  DOM [Check Attributes]
  - Element.attributes
  - Element.hasAttribute
  - Element.hasAttributes
  - Element.removeAttribute
  */ 
// DOM Create Elements
/*
 =========================================
  DOM [Create Elements]
  - createElement
  - createAttribute
  - createComment
  - createTextNode
  - appendChild
*/
// DOM Events
/*
  DOM [Events]
  - Use Events On HTML
  - Use Events On JS
  ========================
  --- onclick
  --- oncontextmenu
  --- onmouseenter
  --- onmouseleave

  --- onload
  --- onscroll
  --- onresize

  --- oninput
  --- onchange

  --- onfocus
  --- onblur
  --- onsubmit => Form

  --- focus()
*/
//ClassList
/*
    ClassList

    length()
    contains()
    item()

    Add()
    remove()
    toggle()
*/
// Csstext
/*
  --- csstext
  --- removeProperty()
  --- setProperty()
  --- cssRules
  --- document.styleSheets[0].cssRules[0].style
      console.log(document.styleSheets[0].cssRules[0].cssText);
 */
// Add Element Ways
/*
  --- before()
  --- after()

  --- append()
  --- prepend()
*/
// Children
/*
  DOM [Deal With Childrens]
  - children    => Element
  - firstElementChild
  - lastElementChild
  
  - childNodes  =>All
  - firstChild  =>First(All)
  - lastChild   =>Last(All)
*/
// Sibling
/*
  --- nextElementSibling
  --- pervElementiousSibling

  --- nextSibling
  --- perviousSibling
  --- parentElement

 */
// CloneNode
/*
  => copy element with all attibutes ,true = with all elment inside it (text ,div...) 
  
  --- cloneNode(def=false)  

  */ 
// AddEventListener
/*
--- addEventListener("event",fuction(){})
=> --------------------------------------
=> can used for muliple click
=> can add event before element created
=> console.log(e.target.className ==="Clone" ? "I'm Clone":e.target);

 */
// element Type Ways
/*
  --- tagName, nodeName => to Determine the type of Element;
*/
// regex 
/* 
abc => abc only 
\d  => 0-9 only
\w  => a-z , A-z, 0-9 ,_ only
.   => any character
\s  => Spaces
-----------------------------
^     => Start with    pattern
$     => Start with    pattern
+     => One or more   pattern
*     => zero or more  pattern
{n}   => n times partten 
[]    => only one character
*/


// --------------------------->      BOM  => (Broswer Object Model)      <-------------------------
// BOM [Browser Object Model]
/*  
    - alert(Message) => Need No Response Only Ok Available
    - confirm(Message) => Need Response And Return A Boolean
    - prompt(Message, Default Message(PlaceHolder)) => Collect Data
*/

// BOM [setTimeout clearTimeout]
/*
- setTimeout(Function, Timeout, Additional Params)
- clearTimeout(Identifier) => Clear  setTime
*/

// BOM [setInterval clearInterval]
/*
    - setInterval(Function, Millseconds, Additional Params)
    - clearInterval(Identifier) => Clear  setTime
*/

// BOM [Window Open And Close]
/*
    - open(URL [Opt], Window Name Or Target Attr [Opt], Win Features [Opt], History Replace [Opt])
    - close()
    - Window Features
    --- left [Num]
    --- top [Num]
    --- width [Num]
    --- height [Num]
    --- menubar [yes || no]
*/


// BOM [Window Location Object]
/*
    - location Object
    --- href Get / Set [URL || Hash || File || Mail]
    --- replace()
    --- host /hostName
    --- protocol
    --- hash => #to move between sections
    --- reload() => true
    --- assign()
*/

//Window History Object
/*
    - History API
    --- Properties
    ------ length

    --- Methods
    ------ back()
    ------ forward()
    ------ go(Delta) => Position In History

    Search [For Advanced Knowledge]
    - pushState() + replaceState()

    if website = https://Orca.com u need to add new subweb => profile 

    (1)  pushState()

      history.pushState({}, "", "/profile"); 
      will change the URL, and keep the old one in the browser history 
      (ie. pressing the back button will take you back)
    
    (2)  replaceState()

    history.replaceState({}, "", "/profile"); 
    will change the URL in the browser 
    (ie. pressing the back button won't take you back)

*/

//BOM [Scroll, ScrollTo, ScrollBy,scrollX,scrollY Focus, Print, Stop]
/*
    - stop()
    - print()
    - focus()
=============================
    - scrollTo(x, y || Options)

        window.scrollTo({

          left: 100,
          top: 500
          
        });
====================
    - scroll(x, y || Options)
    - scrollBy(x, y || Options)

    - Practice => Scroll To Top
    - scrollX [Alias => PageXOffset] => read only
    - scrollY [Alias => PageYOffset] => read only
*/
// This Object user === this 

//     ---------------------------> BOM => LocalStorage and Session Storage <-------------------------
/*
  BOM [Browser Object Model]
  Local Storage

  - setItem Methods(3)
  - getItem
  - removeItem from local storage not live server
  - clear
  - key


  Info
  - No Expiration Time
  - HTTP And HTTPS
  - Private Tab
*/

// window.localStorage.clear();



// when button is clicked remove from  local storage 
// =======================================================================
// Refresh =>  add new -> remove old 
// Delete
// =======================================================================
//task


let input = document.querySelector(".inputValue");
let btn =document.querySelector(".btn");
let container = document.querySelector(".container");
let userArr = JSON.parse(localStorage.getItem("User-Tasks")) || [];


// ----------------------------------------------------------------------------
//all div this local storage have still 
if(localStorage.getItem("User-Tasks")){
  showDiv();
}
// ----------------------------------------------------------------------------
function showDiv() {
  userArr.forEach(local=>{createDiv(local);})
}
// ----------------------------------------------------------------------------



// ----------------------------------------------------------------------------
btn.addEventListener("click",function(e){
  // stop sending data to Server
  e.preventDefault();
  const uservalue =input.value.trim().toLowerCase();
  // if user add task and not Empty
  if(uservalue.length > 0 ) {

    let flag=true; // control create task
    // to loop all object
      userArr.forEach(us=>{ 
      // if object has title == user task
        if(us.title === uservalue) { flag=false; }
      });

    // if arr this has all object  not Equal input.value 
    if(flag){
      createTask(uservalue);
    }else {
      window.alert("this task is added before");
    }
  }else{window.alert("You must add Task.")}
  input.value = "";// clear user task
});
// ----------------------------------------------------------------------------











// ----------------------------------------------------------------------------
function createTask(uservalue){
  let userObj ={
    id:crypto.randomUUID(),
    title:uservalue
  }
  userArr.push(userObj);
  let userJson = JSON.stringify(userArr);
  window.localStorage.setItem("User-Tasks",userJson);

  createDiv(userObj);
}
// ----------------------------------------------------------------------------





// ----------------------------------------------------------------------------
function createDiv(data){
    //Start   Box
    let box = document.createElement("div");
    box.className="box";
    box.id=data.id;
    //End  Box
// ------------------------------------------------------




// ------------------------------------------------------
    // Start  Span
    let span = document.createElement("span");
    let spantxt = document.createTextNode(data.title);
    span.appendChild(spantxt);
    box.appendChild(span);
    // End  Span
// ------------------------------------------------------


// ------------------------------------------------------
    // Start Create Delete Button
    let delBtn = document.createElement("button");
    let btntxt=document.createTextNode("Delete");
    delBtn.value="Delete";
    delBtn.appendChild(btntxt);
    box.appendChild(delBtn);
// ------------------------------------------------------




// ------------------------------------------------------
    delBtn.addEventListener("click",function(){
      newUserArr(box);
      box.remove();
    })
    // End Create Delete Button
// ------------------------------------------------------




  container.appendChild(box);
  container.classList.remove("hidden");

}
// ----------------------------------------------------------------------------












// ----------------------------------------------------------------------------
function newUserArr (box){
  let newArr =[];
  userArr.forEach(b=>{
    if(b.id !== box.id){newArr.push(b);}
  });
  userArr=newArr;
  localStorage.setItem("User-Tasks", JSON.stringify(userArr));

  if(userArr.length ==0){ container.classList.add("hidden"); }
}
// ----------------------------------------------------------------------------