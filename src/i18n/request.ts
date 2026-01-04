import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';
import uz from '../../messages/uz.json';
import ru from '../../messages/ru.json';
import en from '../../messages/en.json';


const messagesMap = {
  uz,
  ru,
 en,
};

export default getRequestConfig(({requestLocale}) => {
  let locale = routing.defaultLocale;
  
  if (requestLocale && hasLocale(routing.locales, requestLocale)) {
    locale = requestLocale;
  }

  return {
    locale,
    messages: messagesMap[locale as keyof typeof messagesMap] || messagesMap[routing.defaultLocale],
  };
});
