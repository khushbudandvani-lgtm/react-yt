
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'
const App=()=>{
  const users=[
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'Education helps us gain knowledge, build confidence, and create a brighter future.',
      tag:'Satisfied'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'Hard work is the key to success. It helps us achieve our dreams and goals.',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1534665482403-a909d0d97c67?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      intro:'A true friend always supports us and makes our life happy and beautiful.',
      tag:'Underbanked'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}
export default App