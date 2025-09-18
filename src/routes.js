import Dashboard from './pages/dashboard';
import Venues from './pages/venues';
import Enquiries from './pages/enquiries';
import Profile from './pages/profile';
import Login from './pages/login';
// import Signup from './pages/signup';
import Logout from './pages/logout';

const routes = [
  { path: '/', component: Dashboard },
  { path: '/venues', component: Venues },
  { path: '/enquiries', component: Enquiries },
  { path: '/profile', component: Profile },
  { path: '/login', component: Login },
  { path: '/logout', component: Logout }
];

export default routes;
