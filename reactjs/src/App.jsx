import React from 'react'
import Card from './components/Card'

const jobs = [
  {
    id: 1,
    company: "Amazon",
    logo: "https://imgs.search.brave.com/cSGw_fGTMAWpTLl0Hxxd-bs68RaucqEzdr3eGo6lWnA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9hbWF6/b24tbG9nby1lZGl0/b3JpYWwtaWxsdXN0/cmF0aXZlLXdoaXRl/LWJhY2tncm91bmQt/ZXBzLWRvd25sb2Fk/LXZlY3Rvci1qcGVn/LWJhbm5lci1haS1h/bWF6b24tbG9nby1l/ZGl0b3JpYWwtaWxs/dXN0cmF0aXZlLTIw/ODMyOTEwNy5qcGc",
    postedAt: "5 days ago",
    role: "Senior UI/UX Designer",
    tags: ["Part Time", "Senior Level"],
    salary: "$100,000 - $120,000",
    location: "Mumbai, India",
  },
  {
    id: 2,
    company: "Google",
    logo: "https://imgs.search.brave.com/Lv0tf2rZiyREZLvbEB2KCcTZGXppF3LS00K-NEA5hYU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMtMjAyNi5kZXpl/ZW4uY29tL3VwbG9h/ZHMvMjAyNS8wNS9z/cS1nb29nbGUtZy1s/b2dvLXVwZGF0ZV9k/ZXplZW5fMjM2NF9j/b2xfMC04NTJ4ODUy/LmpwZw",
    postedAt: "2 days ago",
    role: "Product Designer",
    tags: ["Full Time", "Mid Level"],
    salary: "$130,000 - $155,000",
    location: "Bengaluru, India",
  },
  {
    id: 3,
    company: "Stripe",
    logo: "https://imgs.search.brave.com/S7_r7kXfeDIw8qfrXFsygJpZNLG9RFfGJhkcu-6NLNk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3ZncmVwby5jb20v/c2hvdy8zMzE1OTIv/c3RyaXBlLXYyLnN2/Zw",
    postedAt: "1 week ago",
    role: "Systems Engineer",
    tags: ["Remote", "Lead Level"],
    salary: "$160,000 - $190,000",
    location: "Remote",
  },
  {
    id: 4,
    company: "Figma",
    logo: "https://imgs.search.brave.com/B41BVgNqE6VrEXVdozEf4CIJ3izCjvRItunrM2mRCoc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/cG5nbWFydC5jb20v/ZmlsZXMvMjMvRmln/bWEtTG9nby1QTkct/SEQucG5n",
    postedAt: "3 days ago",
    role: "Interaction Designer",
    tags: ["Full Time", "Senior Level"],
    salary: "$140,000 - $165,000",
    location: "Hyderabad, India",
  },
];

const App = () => {
  return (
    <div className='parent'>

      {
        jobs.map(function(job, idx){
          return <div key={idx}>
            <Card job={job} />
          </div> 
          
        })
      }

    </div>
  )
}

export default App
