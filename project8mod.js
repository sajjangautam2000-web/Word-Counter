const textContainer=document.querySelector("#text-area");
let characters=document.querySelector("#character");
let words=document.querySelector("#words");
let sentence=document.querySelector("#sentence");
let readingTime=document.querySelector("#time");
let paragraph=document.querySelector("#paragraph");
let deleteButton=document.querySelector(".icon");
let characSpace=document.querySelector("#characterSpace");
textContainer.addEventListener("input",(event)=>{
    let charac=event.target.value;
    let charcount=0;
    let charWithSpace=0;
    let nofSentence=0;
    let i;
    for(i=0; i<charac.length; i++)
    {
        if(charac[i]!=" "&&charac[i]!="\n")
        {
            charcount++;
        }
    }
    characters.textContent=charcount;
    for(i=0; i<charac.length; i++)
    {
        charWithSpace++;
    }
    characSpace.textContent=charWithSpace;
    for(i=0; i<charac.length; i++)
    {
        if(charac[i]==="."||charac[i]==="?"||charac[i]==="!")
        {
            if(i>0)
            {
                if(charac[i-1]!="."&&charac[i-1]!="?"&&charac[i-1]!="!")
            {
                nofSentence++;
            }
            }
        }
    }
    sentence.textContent=nofSentence;
    const wordArray=charac.trim()===""? [] :charac.trim().split(/\s+/);
    let word=wordArray.length;
    words.textContent=word;
    if(word === 0) {
    readingTime.textContent = "Reading time: 0m:0s";
    }
    else {
    let totalSeconds = (word / 200) * 60;
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = Math.floor(totalSeconds % 60);
    readingTime.textContent =minutes + "m:" + seconds + "s";
    }
    const para=charac.trim()===""?[]:charac.trim().split(/\n\s*\n+/);
    let noOfparagraph=para.length;
    paragraph.textContent=noOfparagraph;
    if(charWithSpace>=textContainer.maxLength-10)
    {
        textContainer.classList.add("limit-reached");
    }
    else{
        textContainer.classList.remove("limit-reached");
    }
})
deleteButton.addEventListener("click",()=>{
    textContainer.value="";
    textContainer.dispatchEvent(new Event("input"));
})