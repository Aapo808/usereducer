import { useLanguage } from '../contexts/LanguageContext';

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  const languageOptions = [
    { code: 'fi', name: 'Suomi' },
    { code: 'en', name: 'English' },
    { code: 'sv', name: 'Svenska' }
  ];

  const handleLanguageChange = (event) => {
    setLanguage(event.target.value);
  };

  return (
    <select value={language} onChange={handleLanguageChange}>
      {languageOptions.map((option) => (
        <option key={option.code} value={option.code}>
          {option.name}
        </option>
      ))}
    </select>
  );
};

export default LanguageSelector;
