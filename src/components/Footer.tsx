import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="bg-green-700 text-white py-8 mt-20">
      <div className="text-center space-y-2">
        <p className="font-semibold text-lg">Faxriddin Asqaraliyev</p>
        <p className="text-green-100">{t('desc')}</p>
        <p className="text-sm text-green-200">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
