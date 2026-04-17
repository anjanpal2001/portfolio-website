const roles = ["ML Engineer","Backend Developer","Data Scientist"];
let i=0,j=0,del=false;

function typing(){
  let txt=roles[i];
  document.getElementById("typing").innerText = txt.substring(0,j);
  if(!del){j++; if(j>txt.length){del=true;}}
  else{j--; if(j==0){del=false;i=(i+1)%roles.length;}}
  setTimeout(typing, del?50:100);
}
typing();

// Contact
// const form=document.getElementById("contactForm");
// form.addEventListener("submit", async(e)=>{
//   e.preventDefault();
//   const inputs=form.querySelectorAll("input,textarea");
//   const data={name:inputs[0].value,email:inputs[1].value,message:inputs[2].value};

//   const res=await fetch('/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
//   const result=await res.json();
//   document.getElementById("response").innerText=result.message;
// });

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message")
  };

  try {
    const res = await fetch("/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    document.getElementById("response").innerText = result.message;
    form.reset();

  } catch (err) {
    document.getElementById("response").innerText = "Something went wrong!";
  }
});