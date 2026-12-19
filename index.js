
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
  if(req.body.question === "video")
   {
      // res.send({received:'https://www.youtube.com/embed/WcB-FiKhNJM?si=5Wj2yyqurX7GlaQg'})

       res.send({received:'https://yt-video-search-one.vercel.app/'})
      
   }
    else if(req.body.question === "meeting" )
   {
      res.send({received:'https://www.youtube.com/embed/u-j2OogHjdg?si=-CwbbUnopVwm5zrc'})
      
   }
    else if(req.body.question === "IRCTC")
   {
      res.send({received:'https://www.irctc.co.in/nget/train-search'})
      
   }
   else if(req.body.question === "PNR"){
     res.send({received:'https://www.indianrail.gov.in/enquiry/PNR/PnrEnquiry.html'})
   }  
    else if(req.body.question === "YT"){
     res.send({received:'https://youtube-player007.vercel.app/'})
   }  
    else if(req.body.question === "YTP"){
     res.send({received:'https://all-in-one-videos.vercel.app/'})
   } 
    else if(req.body.question === "IF"){
     res.send({received:'https://image-finder-007.vercel.app/'})
   } 
    else if(req.body.question === "LW"){
     res.send({received:'https://longest-word-in-sentense006.vercel.app/'})
   } 
})

app.listen(5000,()=>{

    console.log(">>>>>>>Server started at port 8000")

})


//https://image-finder-007.vercel.app/