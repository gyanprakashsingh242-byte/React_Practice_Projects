import React from 'react'
import Cards from './components/cards'


const jobs = [
	{
		brandLogo: 'data:image/jpeg;base64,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',
		company: 'Meta',
		datePosted: '2 days ago',
		post: 'Software Engineer',
		tag: 'Full Time',
		tag2: 'Senior Level',
		pay: '$160/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg',
		company: 'Apple',
		datePosted: '5 days ago',
		post: 'Frontend Engineer',
		tag: 'Full Time',
		tag2: 'Junior Level',
		pay: '$95/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'data:image/png;base64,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',
		company: 'Amazon',
		datePosted: '1 day ago',
		post: 'Backend Engineer',
		tag: 'Full Time',
		tag2: 'Senior Level',
		pay: '$140/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456',
		company: 'Netflix',
		datePosted: '7 days ago',
		post: 'Data Scientist',
		tag: 'Full Time',
		tag2: 'Senior Level',
		pay: '$180/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png',
		company: 'Google',
		datePosted: '3 days ago',
		post: 'ML Engineer',
		tag: 'Full Time',
		tag2: 'Senior Level',
		pay: '$175/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'https://download.logo.wine/logo/Microsoft_Store/Microsoft_Store-Logo.wine.png',
		company: 'Microsoft',
		datePosted: '4 days ago',
		post: 'DevOps Engineer',
		tag: 'Full Time',
		tag2: 'Junior Level',
		pay: '$85/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/nvidia-og-image-white-bg-1200x630.jpg',
		company: 'NVIDIA',
		datePosted: '10 days ago',
		post: 'SRE',
		tag: 'Full Time',
		tag2: 'Senior Level',
		pay: '$155/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'https://www.pngplay.com/wp-content/uploads/13/Tesla-Logo-PNG-HD-Quality.png',
		company: 'Tesla',
		datePosted: '6 days ago',
		post: 'Software Engineer - Autonomy',
		tag: 'Full Time',
		tag2: 'Senior Level',
		pay: '$170/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-1967.jpg?width=672&height=454&name=ibm-logo-1967.jpg',
		company: 'IBM',
		datePosted: '8 days ago',
		post: 'Full Stack Engineer',
		tag: 'Part Time',
		tag2: 'Junior Level',
		pay: '$60/hr',
		location: 'Mumbai, India',
	},
	{
		brandLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOVjTWaheo4E99cgYZ6y14tpsgHlm0VN8Hw&s',
		company: 'Oracle',
		datePosted: '9 days ago',
		post: 'Product Engineer',
		tag: 'Part Time',
		tag2: 'Junior Level',
		pay: '$55/hr',
		location: 'Mumbai, India',
	},
]

const App = () => {
	return (
		<div className="parent">
			{jobs.map(function(elem,idx){
        return <div key={idx}>
          <Cards  compony={elem.company} days={elem.datePosted} logo={elem.brandLogo} post={elem.post} salary={elem.pay} location={elem.location} tag1={elem.tag} tag2={elem.tag2}/>
     
        </div>
         })}
		</div>
	)
}

export default App

