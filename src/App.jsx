 import React from 'react'
 import Card from './components/card'
   
 const App = () => {

 const jobs = [
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1oRv4JBYgYGWbhwtJBKn_KSstr_by38n3Fe9ezOBQKA&s",
    companyName: "Google",
    date: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://i.pinimg.com/1200x/36/ff/72/36ff72fc8d310f1353ecb2e5862296ab.jpg",
    date: "2 days ago",
    companyName: "Amazon",
     post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/meta",
    companyName: "Meta",
    date: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/apple",
    companyName: "Apple",
    date: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hour",
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/netflix",
    companyName: "Netflix",
    date: "10 days ago",
    post: "Backend Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Remote, India"
  },
  {
    brandlogo: "https://png.pngtree.com/element_our/sm/20180627/sm_5b334611860fa.jpg",
    companyName: "Microsoft",
    date: "2 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hour",
    location: "Noida, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5jpcaDpx3pq0EFeUzKjHtR4UHfpKgjRVkiuxXK0VLvA&s",
    companyName: "Adobe",
    date: "4 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$40/hour",
    location: "Delhi, India"
  },
  {
    brandlogo: "data:image/jpeg;base64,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",
    companyName: "NVIDIA",
    date: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Pune, India"
  },
  {
    brandlogo: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzXo4nKIvmtpIrQ50JvTMOPsl7dVKf9DplS931wErqBA&s=10",
    companyName: "Oracle",
    date: "3 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hour",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkoaUNFBslcwg7cNYnARUELG8x_tJW84tNPDVfyD4dxg&s=10",
    companyName: "IBM",
    date: "10 weeks ago",
    post: "Cloud Engineer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Mumbai, India"
  }
];

 
  // jobs.map(function(ele){
  //   console.log(ele)
  // })


   return (
     <div  className='parent'>
      {
        jobs.map(function (ele, idx){
          console.log(idx);
          
        return <div key={idx}>
         <Card
          company={ele.companyName} 
        logo={ele.brandlogo}
        post={ele.post}
        date={ele.date}
        tag1={ele.tag1}
        tag2={ele.tag2}
        pay={ele.pay}
        location={ele.location}
            />
            </div>

        })
     }
 
  
     </div>
   )
 }
 
 export default App