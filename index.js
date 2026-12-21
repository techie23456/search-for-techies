
//image-finder-007.vercel.app
import express from 'express'
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express()

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

 app.post('/api/submit', async(req,res)=>{ 

   let arr= []
  /* if(1)
   {
      for(let i=2;i<101;i++){
      
      if(Number(i)%2 ==0)
      {
         arr.push(i,"\n")
       }
      
      }
        console.log(arr)
        res.send({received:arr})
   
   }*/
  let str = req.body.question

        const request = str.toLowerCase();
        
  if(request === "video")
   {
      // res.send({received:'https://www.youtube.com/embed/WcB-FiKhNJM?si=5Wj2yyqurX7GlaQg'})

       res.send({received:'https://yt-video-search-one.vercel.app/'})
      
   }
    else if(request === "meeting" )
   {
      res.send({received:'https://www.youtube.com/embed/u-j2OogHjdg?si=-CwbbUnopVwm5zrc'})
      
   }
    else if(request === "irctc")
   {
      res.send({received:'https://www.irctc.co.in/nget/train-search'})
      
   }
   else if(request === "pnr"){
     res.send({received:'https://www.indianrail.gov.in/enquiry/PNR/PnrEnquiry.html'})
   }  
    else if(request === "yt"){
     res.send({received:'https://youtube-player007.vercel.app/'})
   }  
    else if(request === "ytp"){
     res.send({received:'https://all-in-one-videos.vercel.app/'})
   } 
    else if(request === "if"){
     res.send({received:'https://image-finder-007.vercel.app/'})
   } 
    else if(request === "lw"){
     res.send({received:'https://longest-word-in-sentense001.vercel.app/'})
   } 
    else if(request === "rh"){
     res.send({received:'https://react-hooks-explained007.vercel.app/'})
   } 
   else if(request === "pip"){
     res.send({received:'https://reactvideos-001.vercel.app/'})
   } 
    else if(request === "ytpip"){
     res.send({received:'https://youtube-picture-in-picture.vercel.app/'})
   } 
})

app.listen(5000,()=>{

    console.log(">>>>>>>Server started at port 5000")

})


//https://image-finder-007.vercel.app/