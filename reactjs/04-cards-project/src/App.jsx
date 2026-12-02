import React from 'react'
// import {Bookmark} from 'lucide-react'
import Card from './components/card'
import User from './components/user'
const App=()=>{

  const jobs = [
  {
    brandlogo: "https://imgs.search.brave.com/IEVm-jXm8fqTB8_sBrFF5mP5h1DkJEZCdii2h-CVSw4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/bWFrZXJyLmFpL2Js/b2cvd3AtY29udGVu/dC91cGxvYWRzLzIw/MjQvMDEvZ29vZ2xl/LWxvZ28tMTAyNHg2/MTUucG5n",
    name: "Google",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 45,
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/PG2QUI49H-vdDbBD3pAr0LePoXCW2Zi-Cud8iY6269o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMudHVyYm9sb2dv/LmNvbS9ibG9nL2Vu/LzIwMjEvMDYvMTQw/NTAwMDQvbG9nby1h/bWF6b24ucG5n",
    name: "Amazon",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 42,
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/f8ZEazIlxh4OkgNz-ascWvqVQe1cQE-y4V7yhRBsP7o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YnJhbmRmZXRjaC5p/by9pZFd2ejVUM1Y3/L3RoZW1lL2xpZ2h0/L2xvZ28uc3ZnP2M9/MWJ4aWQ2NE11cDdh/Y3pld1NBWU1YJnQ9/MTY3NzA4ODI0NTE4/MQ",
    name: "Meta",
    datePosted: "1 week ago",
    post: "Product Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 65,
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/egku6TbamOaZCx0D2r-9J3GQwV0KLhpNFcEfZm9y64w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2tZ/WWRNRDg2TVlROXVa/bXN1dWNpclMuanBn",
    name: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 55,
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/hOMgBPTzDRvNZ5CKudIuJBYSU0UuJ6Ol9paGFBWvSpU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zcC1h/by5zaG9ydHBpeGVs/LmFpL2NsaWVudC90/b193ZWJwLHFfZ2xv/c3N5LHJldF9pbWcs/d183MDAsaF80MDAv/aHR0cDovL2Fzc2V0/cy5kZXNpZ25oaWxs/LmNvbS9kZXNpZ24t/YmxvZy93cC1jb250/ZW50L3VwbG9hZHMv/MjAyMy8xMi80Lmpw/Zw",
    name: "Netflix",
    datePosted: "10 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 85,
    location: "Remote, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/1fzLCWl4_SXq0fHfaiQ1V-tEX4lybVDaxOtzxdv_2gY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjAv/MDkvTWljcm9zb2Z0/LUxvZ28tMjAxMi1w/cmVzZW50LTcwMHgz/OTQuanBn",
    name: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/Zpbuy3SAbvwE84ifsrYnfcIAA94f1FCQLQKvGFRKRv4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2hZ/Qm90N3NMQjJQVHZ2/SEN3bXBITlgucG5n",
    name: "NVIDIA",
    datePosted: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 75,
    location: "Pune, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/njY2Lh4WeFHMeRSuuRiMCEgw88GUtCFTSwuRp7QkZNo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L0R0/R3RMZGE0N1ZkUzhw/RTJpSkxiQlouanBn",
    name: "Adobe",
    datePosted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 38,
    location: "Noida, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/vodh0PhTbMlObb8Zj9fCW4QMMGb6aXj-CRb5MxI2JlM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9saXN0/Y2FyYnJhbmRzLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAx/NS8xMS90ZXNsYS1s/b2dvLWJsYWNrLTYw/MHgzMzguanBn",
    name: "Tesla",
    datePosted: "1 week ago",
    post: "Data Scientist",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 68,
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://imgs.search.brave.com/VE5ayi9a52FzKoKzNoJ8OlyfLJICG9qFEhfKKxQh71Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tYXJr/ZXRpbmcuZGNhc3Nl/dGNkbi5jb20vYmxv/Zy8yMDE4L1NlcHRl/bWJlci9VYmVyLVdv/cmRtYXJrL0RJX1Vi/ZXItV29yZG1hcmtf/QmFubmVyXzgyOHgz/MDAuanBn",
    name: "Uber",
    datePosted: "3 weeks ago",
    post: "React Native Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 48,
    location: "Bangalore, India"
  }
];

  console.log(jobs);
  // const arr=[10,20,30]
  // const arr=[10,20,30,40];

  // arr.forEach(function(){
  //   console.log('hello');
  // })

  return(
    <div className="parent">
      {jobs.map(function(elem,idx){
        return <div key={idx}>
           <Card company={elem.name} post={elem.post} datePosted={elem.datePosted} tag1={elem.tag1}  brandlogo={elem.brandlogo} pay={elem.pay} tag2={elem.tag2} />
        </div>
      })}
      {/* {arr.map(function(elem){
        return <User name={elem}/>
      })} */}

      {/* <Card />
      <Card /> */}
      {/* <User name="Sarthak" />
      <User name={arr[0]} />

      {arr.map(function(elem){
        return <h1>{elem*2}</h1>
      })} */}
      
    

      {/* <div className="card">
        <div className="top">
          <img src="data:image/webp;base64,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" alt="hi"/>
          <button type="button">save </button>
        </div>
        <div className="center">
          <h3>Amazon <span>5 days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
          <div className="tag">
            <h4>Part Time</h4>
            <h4>Senior Level</h4>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>$120/hr</h3>
            <p>Mumbai,India</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>

       <div className="card">
        <div className="top">
          <img src="data:image/webp;base64,UklGRlYGAABXRUJQVlA4IEoGAADwJQCdASqkAJQAPoFAm0mlJCKhInYK+KAQCWVu4XHb/tG+e6cS9tbEweajAfm//S+oB0gPMB/H/7R+0fv1ehj/ueoB/c+ol59n2Pv3M/aX2xtVJ8W/27tS/y9ka/EsRG1bu1Ol8cHMpVaDRPIB9TewZ+uXpd+yX9tPYz/bAknpy0Qd8vvTUb9p93gsLOH8PRzeYpiuHhSqcm/x/D19/vhq1pYxOU+cUGR2ve1gHWsmsPtlR5i+bhMJts2o1bU52KZHlR+k6m+FkSgrs1hjscPWczWlJ8jLeRns4E9/QowT7lHrdTdjW4d0VG3Qt9uyqNGffqGqJtOidAo59c3OTRQXDfvyoMCncN6Z1vfYaAHiEi0ju3+5TgvHFOpFAXlnrOJDglg2+3NZmEj2GpD82kiweVcm/afesAAA/v8wpapehfeBkPM0nHzJ2rsne19WsiJBAYc50VzW83h4dstr5gplaqoXnLPcosCpf9z55XRm8LUyInj81LhaS3D+dA76FqsfwKIFqnvxjzK3VJyYgmA9ROmXL8y9U/NTVFVXT/Tqq8i8FN68AQ9i8Y5767GGUWM4h3LzxIOByF2+vtpk9tao7fg3hZKk6owsoEOnD4c3htRN/9UpG5RquQFRo/TxFRZTmtOHKQuOQYVQ/OKaXY1wq8CiVwkBLNGQWFZI5Wsz4vbC3M3IT3dkeAja4OGzBR2ivlYXXKcwrlDx++4xXW+E8MPhSi0t+0+fKlBhVEVpayycEgqyC+Y3xgxsxfSd70OtSEjoxNzqsKYZ6vOOen/MAmNzOY9yyLEy+L5Y7v1xR8syUpo1nivsvNtyvp/Uf7gvKWFMfNPUXtYtlHT/HzDhK72GozsorrkYEHgkBqyFZUCwN7+3R/zJAB+Zu4oP0+liVrIkrHUwIQBHlCbYeT2HXfukdHgIdNPcAHL/t2JYafnvROfjoJTyS3qtC30QC0Uykof/g2bGT+3ptXG9veMbXG1Cw7paATzY3g2yQLATa0RdvrPb+HvDj5wuyLfglvYyVy9zw59QCNTjrfktC5k75fSy49D2HNBil94JwHydv/NRfeN956UuBuRgvyB32qm5AU5J3JtqV59vckXX452ceUgsDbd7aKzCJ48FtVV1tMaNBkH2LGUKQA50/ZIrTwBHE09pu0lUgtFpQlRhqUGsN2tHZWn6WwPHtMXvNu5nQXAC0ajLXkpTXWWhI5A7LmniIZh9tI1bxTXszrjKEQOXalnabXZYX0xi2lO6NIDz3xaMuOv6PeesBUZAQ6pqEfTf9RKt6NiY8d8lSo25Cyak02QepooQWKIuK8kSUsT/in6WqCWvkMKyfRyoEajtXrQRIWi9fMnnwI1Zbr6WinuEpMhHGRKqWuxghyE9dVpddcWWfec8xF3V5hTPf5b24BPwK2/tQU9ukN04uh1sXz9o8AeYEDxT8ntAowXDvabnE+Oy8+fZ+fpv8YgYAdzy2ZW6buhMdBdGzabC31SXoZRHCFfwwHC733UuIWXrMKG30TOxL20yHz32WEbMOk/riPoGI64aTGiOkV2FrnZHi2O646F8ZDdB2P1eJdD4kyrRBAgPYrmyvjmp18sJnEMXxrpfvWpozaNYQEWB9hcVCA9XMcgQv9fILfssGyZxkhVnXjdfRzmAsesWc4Oqte7FcbNxw/qhKC2LA28av4+YUxPkq5OSr06kFQA/xIbgs3jqWdSTI1k53xlZVH9yJaYx/C9TcYXLpnTFkFRdOj8kia3Br3Cb7WIsAvm+TndQBuPP/+iazP/lEdvsvdy/dqdp6p0RoBMndzrtpWmwPJayMiuukxMMNGsbEnKnQpdncOQb4rj7MnHaVStInOiQ/yAC/DXgi4zKB0bt9FQDV6nvUgR0mKR6f3cSipQFemZUwULcJo8/aISyT/hgrFai5FAp9sNREEfi3tFMiALNZ5+w51bjatDCn4rxco6oPmu6yIt+s9LdR0JtjYGdDCKlecsxoY8jBE159mP2FGDXU7Qh09f8Si96xhcE88dcw7n/XwXdzV9uJ0RWCnnrGqaU4rmEm+0uhPzGxz+I3qiXu4xxipZEL2IU6z7uq+GQI8oAbVnwzmgF6kX3YHNTY5/4G36I2Thk5TJgGXWXwYUhOayDX2cKCyTVk6QX34AAAA==" alt="hi"/>
          <button type="button">save </button>
        </div>
        <div className="center">
          <h3>Amazon <span>5 days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
          <div className="tag">
            <h4>Part Time</h4>
            <h4>Senior Level</h4>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>$120/hr</h3>
            <p>Mumbai,India</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div> */}
    </div>
    
  )
}

export default App;
