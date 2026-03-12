import React, { useState } from 'react'
import './App.css'
import Header from './components/header/header'
import Main from './components/main/main'
import Toast from './components/toast/toast'


const App: React.FC = () => {
  const [search, setSearch] = useState<string>("")

  return (
    <>
      <Header search={search} setSearch={setSearch} />
      <Toast />
      <Main search={search} />
    </>
  )
}

export default App
