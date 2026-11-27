import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
 
const nextConfig: NextConfig = {
  // stray ~/package-lock.json made Next infer the home dir as workspace root
  turbopack: { root: __dirname },
};
 
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);