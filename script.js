async function lookup(){
    const username=document.getElementById("username").value;
    if(!username) return;

    const userReq=await fetch("https://users.roblox.com/v1/usernames/users",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({usernames:[username],excludeBannedUsers:false})
    }).then(r=>r.json());

    if(!userReq.data.length){alert("User not found");return;}
    const id=userReq.data[0].id;

    const info=await fetch(`https://users.roblox.com/v1/users/${id}`).then(r=>r.json());
    const avatar=await fetch(`https://thumbnails.roblox.com/v1/users/avatar?userIds=${id}&size=420x420&format=Png&isCircular=false`).then(r=>r.json());
    const presence=await fetch(`https://presence.roblox.com/v1/presence/users`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({userIds:[id]})
    }).then(r=>r.json());

    const past=await fetch(`https://users.roblox.com/v1/users/${id}/username-history?limit=10`).then(r=>r.json());
    const badges=await fetch(`https://badges.roblox.com/v1/users/${id}/badges?limit=10`).then(r=>r.json());
    const outfit=await fetch(`https://avatar.roblox.com/v1/users/${id}/currently-wearing`).then(r=>r.json());

    document.getElementById("avatar").src=avatar.data[0].imageUrl;
    document.getElementById("name").innerText=info.displayName+" (@"+info.name+")";
    document.getElementById("userid").innerText="User ID: "+id;
    document.getElementById("created").innerText="Created: "+new Date(info.created).toLocaleDateString();
    document.getElementById("desc").innerText=info.description||"No description";

    const last=presence.userPresences[0];
    document.getElementById("lastonline").innerText=
        last.lastOnline ? "Last Online: "+new Date(last.lastOnline).toLocaleString() : "";

    // past usernames
    const pastList=document.getElementById("past");
    pastList.innerHTML="";
    past.data.forEach(p=>{
        const li=document.createElement("li");
        li.innerText=p.name;
        pastList.appendChild(li);
    });

    // badges
    const badgeBox=document.getElementById("badges");
    badgeBox.innerHTML="";
    badges.data.forEach(b=>{
        const img=document.createElement("img");
        img.src=`https://thumbnails.roblox.com/v1/badges/icons?badgeIds=${b.id}&size=150x150&format=Png`;
        badgeBox.appendChild(img);
    });

    // outfit
    const outfitBox=document.getElementById("outfit");
    outfitBox.innerHTML="";
    if(outfit.assetIds){
        outfit.assetIds.forEach(id=>{
            const img=document.createElement("img");
            img.src=`https://thumbnails.roblox.com/v1/assets?assetIds=${id}&size=150x150&format=Png`;
            outfitBox.appendChild(img);
        });
    }

    document.getElementById("result").classList.remove("hidden");
}