import { useTranslation } from 'react-i18next';
import { Globe, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);

    const languages = [
        { code: 'uz', name: 'O\'zbekcha', flag: '🇺🇿' },
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'ru', name: 'Русский', flag: '🇷🇺' }
    ];

    const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

    const changeLanguage = (code) => {
        i18n.changeLanguage(code);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-dark-900/50 border border-dark-800 hover:border-primary-500/30 transition-all group min-w-[85px] justify-between"
            >
                <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-dark-500 group-hover:text-primary-500 transition-colors" />
                    <span className="text-[9px] font-black text-white uppercase tracking-widest">{currentLang.code}</span>
                </div>
                <ChevronDown className={`w-3 h-3 text-dark-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                    <div className="absolute top-12 right-0 w-40 rounded-2xl bg-dark-900 border border-dark-800 shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
                        {languages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => changeLanguage(lang.code)}
                                className={`w-full flex items-center gap-3 px-5 py-3 hover:bg-dark-800 transition-colors text-left ${i18n.language === lang.code ? 'bg-primary-600/10' : ''}`}
                            >
                                <span className="text-lg">{lang.flag}</span>
                                <span className={`text-[10px] font-black uppercase tracking-widest ${i18n.language === lang.code ? 'text-primary-500' : 'text-dark-400'}`}>
                                    {lang.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
