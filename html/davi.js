const gettoggle=document.getElementById("icons");


function isdarkmode(){
    const getelementbody= document.body;
    if(getelementbody.cllassname==="dark-theme"){
        getelementbody.cllassname="";
        gettoggle.src="https://cdn-icons-png.freepik.com/512/4445/4445942.png";

    }else{
        getelementbody.cllassname="dark-theme";
        gettoggle.src="images/moon.png";
    }
}
gettoggle.addEventListener("click", isdarkmode);