import React from 'react'

const About = () => {
  const MailHandler = () => {
      window.open("https://mail.google.com/mail/?view=cm&fs=1&to=anantpachori550@gmail.com&su=Feedback%20on%20MyRecipeSite")
  }
  return (
    <div className='px-6 py-10 flex flex-col items-center justify-center'>
      <h1 className='mb-5 text-3xl text-bold rounded-xl shadow-md'>About- My Recipe Site</h1>
      <p className='font-thin'>Welcome to <strong>My Recipe Site</strong>- your personal space to add, manage, and share delicious recipes with others!</p>
      <section className='mt-15 text-center'>
        <h3 className='text-xl font-bold mb-2'>Connect with the Creator</h3>
        <p className='font-thin'>Have suggestions or want to collaborate ? Let's connect!</p>
        <div className='flex justify-center space-x-4'>
          <button onClick={MailHandler} className='px-4 py-2 rounded-lg hover:bg-gray-500' href="mailto:anantpachori550@gmail.com"><b>Mail</b></button>
          <a href="https://github.com/anantpachori01" className='rounded-lg hover:bg-gray-500 px-4 py-2'><b>GitHub</b></a>
        </div>
      </section>
    </div>
  )
}

export default About