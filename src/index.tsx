import { createRoot } from 'react-dom/client';
import './index.css';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import IRoutes from './routes';

const root = createRoot(document.getElementById('root'));

root.render(
  <ConfigProvider
    locale={zhCN}
    theme={{
      components: { Layout: { footerBg: '#001529', } }
    }}>
    <IRoutes />
  </ConfigProvider>
);
