import { Routes } from '@angular/router';
import { AboutComponent } from './Pages/about/about.component';
import { HomeComponent } from './Pages/home/home.component';
import { FeedbackComponent } from './Pages/feedback/feedback.component';
import { CardComponent } from './card/card.component';
// import { SignUpComponent } from './Pages/sign-up/sign-up.component';
// import { SignInComponent } from './Pages/sign-in/sign-in.component';
import { AdminComponent } from './Pages/admin/admin.component';
import { QuestionsComponent } from './Pages/questions/questions.component';
import { ContactUsComponent } from './Pages/contact-us/contact-us.component';
import { HelpComponent } from './Pages/help/help.component';
import { VehicleComponent } from './Pages/vehicle/vehicle.component';

export const routes: Routes = [

    {path:'about',component:AboutComponent},
    {path:'',component:HomeComponent},
    {path:'feedback',component:FeedbackComponent},
    {path:'card',component:CardComponent},
    // {path:'signup',component:SignUpComponent},
    // {path :'signin',component:SignInComponent},
    {path:'questions',component:QuestionsComponent},
    {path:'contactus',component:ContactUsComponent },
    {path : 'help',component:HelpComponent},
    {path : 'vehicle',component:VehicleComponent},
    {path : 'admin',component:AdminComponent}
];
