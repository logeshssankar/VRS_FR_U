import { Routes } from '@angular/router';
import { AboutComponent } from './Pages/about/about.component';
import { HomeComponent } from './Pages/home/home.component';
import { FeedbackComponent } from './Pages/feedback/feedback.component';
import { QuestionsComponent } from './Pages/questions/questions.component';
import { ContactUsComponent } from './Pages/contact-us/contact-us.component';
import { HelpComponent } from './Pages/help/help.component';
import { VehicleComponent } from './Pages/vehicle/vehicle.component';
import { VehicleListComponent } from './admin-pof/vehicle-list/vehicle-list.component';
import { SignupComponent } from './components/signup/signup.component';
import { SigninComponent } from './components/signin/signin.component';
// import { AdminComponent } from './admin-pof/admin/admin.component';
import { UserListComponent } from './admin-pof/user-list/user-list.component';
// import { UserComponent } from './user/user.component';
import { AdminDashboardComponent } from './admin-pof/admin-dashboard/admin-dashboard.component';
import { CartComponent } from './cart/cart.component';
// import { SignupComponent } from './components/signup/signup.component';
// import { UserDashboardComponent } from 'user-dashboard/user-dashboard.component';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { VehiclecardComponent } from './vehiclecard/vehiclecard.component';
import { AdminRentedVehiclesComponent } from './admin-rented-vehicles/admin-rented-vehicles.component';
import { AdminComponent } from './admin-pof/admin/admin.component';
import { OrderComponent } from './order/order.component';

export const routes: Routes = [
 
    { path: 'vehiclelist', component: VehicleListComponent },
    {path:'about',component:AboutComponent},
    {path:'home',component:HomeComponent},
    {path:'feedback',component:FeedbackComponent},
    {path:'questions',component:QuestionsComponent},
    {path:'contactus',component:ContactUsComponent },
    {path : 'help',component:HelpComponent},
    {path : 'vehicle',component:VehicleComponent},
    {path : 'signUp',component:SignupComponent},
    {path :'',component:SigninComponent},
    {path: 'admin',component:AdminComponent},
    { path: 'userlist',component:UserListComponent},
    { path:'signIn',component:SigninComponent},
    { path:'admin-dashboard',component:AdminDashboardComponent},
    { path:'cart',component:CartComponent},
    { path:'user-dashboard',component:UserDashboardComponent},
    { path:'vehiclecard',component:VehiclecardComponent},
    { path:'rented-vehicles',component:AdminRentedVehiclesComponent},
    { path:'order',component:OrderComponent}
   
];
