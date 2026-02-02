import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const FaviconUpdater = () => {
  const location = useLocation();

  useEffect(() => {
    const favicon = document.getElementById('favicon') as HTMLLinkElement;

    switch (location.pathname) {
      case '/easyMode':
        favicon.href = '/images/card-back-green-easy.png';
        break;
      case '/mediumMode':
        favicon.href = '/images/card-back-orange-medium.png';
        break;
      case '/hardMode':
        favicon.href = '/images/card-back-red-hard.png';
        break;
      default:
        favicon.href = '/images/default.png';
    }
  }, [location]);

  return null;
};

export default FaviconUpdater;
