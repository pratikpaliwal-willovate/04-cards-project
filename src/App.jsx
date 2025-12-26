import Card from './components/cards.jsx'


const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://images.unsplash.com/photo-1662947190722-5d272f82a526?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29vZ2xlJTIwbG9nb3xlbnwwfHwwfHx8MA%3D%3D",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 45, // dollars per hour
    location: "Bangalore, India"
  }, 
  {
    brandLogo: "https://images.unsplash.com/photo-1649734926695-1b1664e98842?q=80&w=1162&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 40,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://images.unsplash.com/photo-1644035525244-893298c05355?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWV0YSUyMGNvbXBhbnklMjBsb2dvfGVufDB8fDB8fHww",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 60,
    location: "Remote"
  },
  {
    brandLogo: "https://images.unsplash.com/photo-1662946834879-e42e04811369?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGFwcGxlJTIwY29tcGFueSUyMGxvZ298ZW58MHx8MHx8fDA%3D",
    companyName: "Apple",
    datePosted: "1 week ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 50,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://images.unsplash.com/photo-1678329885854-12e95fe12e4f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TmV0ZmxpeCUyMGNvbXBhbnklMjBsb2dvfGVufDB8fDB8fHww",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Remote"
  },
  {
    brandLogo: "https://images.unsplash.com/photo-1662947036644-ecfde1221ac7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWljcm9zb2Z0JTIwY29tcGFueSUyMGxvZ298ZW58MHx8MHx8fDA%3D",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Web Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 48,
    location: "Pune, India"
  },
  {
    brandLogo: "https://images.unsplash.com/photo-1662947475743-35a389428742?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fFRlc2xhJTIwY29tcGFueSUyMGxvZ298ZW58MHx8MHx8fDA%3D",
    companyName: "Tesla",
    datePosted: "10 weeks ago",
    post: "Frontend Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: 65,
    location: "Remote"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ31lF0QwPUffGWg4K9ZEAPTVkAhWmWPHDoBQ&s",
    companyName: "IBM",
    datePosted: "6 days ago",
    post: "UI Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 30,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGlktpez1MDNDcYVzamZk0IoYBgMTHWGfMTg&s",
    companyName: "Oracle",
    datePosted: "2 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 42,
    location: "Noida, India"
  },
  {
    brandLogo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAwFBMVEX///9FWZMAAABDV5JTZJpMX5cxSovl5+43To0tR4pAVZHo6Ohxf6nZ3OY7UY84T46+vr7Gy9urssqzs7Nebp/M0N4mJia+w9W2vND4+Pju7u7FxcV7h66hoaFpd6Td3d2Hh4eXl5evr6+UnbyKlLZubm5qamqjqsV3d3ff398WOIOAgIAoQ4impqZbW1tOTk40NDQTExNBQUEpKSkdHR3R0dFRUVGOmLiPj48NNIHg4uowMDB3hKxfX1+ao8BERERMQaoZAAAH7ElEQVR4nO2aaVfiSBSGSQViKkAhOwn7ooKA7Ubj2M70//9XU3sWEnTOaU/POO/zRahUYj2p7d7SUgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4H/NhVu2VFy3tlrVykGl/GkEv6DNd3fRPzGkroHW6rpwxNzPgv4CQ0Kq/8TQczR0YAtXgfNZ/EZDvxUXfk1DJ1H4JQ3Z8qsbNuws7Ha7ta9o6Pd1ge/5/ucJ/gsM6975Fv73Dbs+DL+YoRsEgfuxtruBm1dTPCExr98zDKOciCzaVMMiw7z6qadIQ5cxagwpY0y1yGU+LddGo0lA47XHbUiYuOx5vi31vEqnw2hmkQp8WuFPqDm04X7AcPGNCB7HSZ/xvSx82Fqt2FBdu58n65eG1/KGZ32DMHRry+NKx6Svq+Nx+SbaybyliVPD5ohq605/IFgy17upR6rHXa8zuFAVuysaO7p00tS/OxqUffcdw6loV+/xSfy4tM2Vyt+l+ixjuCCWvX1KKKs+/rA3CMNGv5Sm6fPWLVNFFzU5nIOa+tr1nEjf7bByPVExHJnVOHCS5aW+55413PB2HZTVvVXkgtdT+am6JmSbMrwi5PtQ/MbhHSFX5jE9QtrytW6uVKk0jGNua+jVM2WlFk0a3spOe+V3+6tMxT6VgmySKY/EPC02vI9bWeI2spUhIXNbOCZkmjDkddrm0qXt4Dl5LiVKh4WG3sVpEwY0NmwqLW7YOJ5U7Mp30TkpD9kZQz5GE996ymxGfiYKf2oNaaiabzgQctDXDnHpjPwoGqW3Tfs5il2PzBr2VRe/ekG2pwQDPsp9M/uby7+6+iNXLzRckOvEt4NpbztR2CbfY8N4Wkq2pCd+VFPvKboMlWGwbDb7WiTqN5vNpfYohSuPUv/G3OHGo7SkDalZlsNluTIyQ7sW+HpchBWPL9SmP9+CQsOxmWUJpumdb0rureEipSLHs+jSTaa4pNeKwPd3utfqO59/Mf1WYXzquL7pp4FvDHUHXezMehQGzHWDnfJaMsc1TwiSc/KVnunDbydl1ZdvyX2gSp6s4WO6C0ulOzmNqwWGHN8Yij41RiumLnomO/aMofStMY+ad9FRm8TuVbwH5jDd7y29Y1Ldu+VdkSHvr03RNWvYM4ZhahYK9sotuTQVG5qVJ9yZnY1ZZWtYZ3x3d8v6W1M/JqjVK2Lj815VeUVv9Mb4ptCQr6XJRSKHaG8No4NebGMOakTPCRm/b2iaN2gYQ7N39D1jGO1E223e/Gb2+UBt7J6udesrqB4W3dtiARGdjKf5F6vttYwHjGGbr0FpxrpXxYb/knxVeYZmrsSpPtPD9JUaw6McwHYVzuRcrhaKml2DLvij0LAUXsnw5G6cHa3D7YO48GMdG45JDmrdncvP9zNjmWPomjHZsZG06atwV0td8+vppxiCbBRgOWPIH79QIWXvMi6bys4jV3zhj1KGw8ssZt29XD/Le+ZFhk5F1yy7Jy2ODWX/mvGczZvZX0USxfNQo8ajCW+iO9F5c9Uf8UoT7U/XzBThcMb7vRd+3HD0qww/dOY9Ntv5QUwquyVuUvPw3afwmPYp39Bt6CqTeB7q0CzMGppRSvMNw5tWBjMD3m2c8OKLz5+J0um5tTQHvqUszq80R1a80ihD38RjfjxlWWJUh7cswwdz/Ds5idbpKGAY74fRe1uLZEEez+8WfZvvn+4WytCY29iAb3w3lEc0JkyrWHNXPeyDhnsZpWY05rFh6eFkZ89BRjh5hszkGtS0z8Rgq0baMHjTXy90cOA6vOOO1HbVjdlSg049YOcM06cRbTE8w8xke04YviSyJMVsKMZtaqeJigxtD9yYmMtue0Ha0OzsvKqcie5Odn+0omb46jOaQEToK/7GigzX6TjzRcThGUO+ujxYw2riHECyEDPzUtfQHIoMHaqHaakm8nKXmr0ijryNYZxatqjvezar983ie+Hw3IJ5FRm/1iuFf13j6V6yEx9k+1OjdEO22lguQ+u0flWeZKi1xbIm6wLDOOlrOXRXtuljnD0ZQ9e1jwubfXsuUAtsVsXzw5VNEEOvcJT+JM/x6qhdrhIJ8IFchTqZkj/4l8eUoPw2Tr6UgzwUyDV0vDjrTyzKK3ZiaPeRFHx052bGfP8pNOQtNulCeK0/Vu1usbkWg5CoFFiJ8mTkweQXPAB4UA29i5OLvTrYyTd07DxK0PKcU8PkH1YN8qAmzptjRo0za2nEg5Dn2X4xF2GMHmt87JLr+Xjb4/FJJGciebo0J1EbEZmtx4uxCPUeTU/8KSIiXigiI3lqUGAYLy6Wm+RJVGzo0FamYovml5fe/PO7xYsJoX/aDOPwlDouHF73+Ceb+dsbHhKzr/1gClUkbg3tuYTZAmupw6jXiVxXcwwdf5KsGb3ZJ7ylwo5u5exuoQzms+18kTqz37TH43ZhbnwYz7Yvi8zl6X62ne3NWzKGwUpFVUsbxwS0Zg5vLvoTeyI8kNUGZScmoKOulqknT4QDb2kW5bA58d47Ef4k7P9iMJWqJv8LI/CpV55Myh71g7hMkf4PC+bJ8/8O9dL/xdGgjdpxeRyV7RN+gyGrnIenGh/Dya8p4pzEhcb7TQIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+N38DROslE8yABnnAAAAAElFTkSuQmCC",
    companyName: "Salesforce",
    datePosted: "1 month ago",
    post: "React JS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 58,
    location: "Bangalore, India"
  }
];

  return (
    <div className = 'parent'>
      {jobOpenings.map(function(elem , indx){
        
        return <div key = {indx}>
          <Card brandLogo={elem.brandLogo} company={elem.companyName} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay}/>
          </div>
      })}

      </div>
  )
}

export default App

