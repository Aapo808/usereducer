import { useLanguage } from './contexts/LanguageContext'
import LanguageSelector from './components/LanguageSelector'
import './App.css'

function App() {
  const { language, translations } = useLanguage()
  const t = translations[language]

  return (
    <div className="app">
      <h1>{t.title}</h1>
      <div className="language-section">
        <label>{t.label}</label>
        <LanguageSelector />
      </div>
      <p>{t.current} {language}</p>
    </div>
  )
}

export default App
