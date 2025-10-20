import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { DOCUMENT } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Import Angular Material modules - Commented out due to version mismatch
// import { MatTooltipModule } from '@angular/material/tooltip';
// import { MatDialogModule } from '@angular/material/dialog';
// import { MatButtonModule } from '@angular/material/button';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatSelectModule } from '@angular/material/select';
// import { MatCheckboxModule } from '@angular/material/checkbox';

// Import Syncfusion modules
import { 
  MultiSelectModule, 
  DropDownListModule, 
  DropDownTreeModule,
  CheckBoxSelectionService 
} from '@syncfusion/ej2-angular-dropdowns';
import { 
  ToolbarService, 
  LinkService 
} from '@syncfusion/ej2-angular-richtexteditor';

// Import CDK modules
import { ClipboardModule } from '@angular/cdk/clipboard';

// Import app components
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MyNfsComponent } from './components/my-nfs/my-nfs.component';
import { NfsCollaboratorComponent } from './components/nfs-collaborator/nfs-collaborator.component';
import { NfsAddCollaboratorComponent } from './components/nfs-add-collaborator/nfs-add-collaborator.component';
import { NfsMembersAdditionalInfoComponent } from './components/nfs-members-additional-info/nfs-members-additional-info.component';

// Import other components that might exist
import { NfsRejectRequestDialogComponent } from './components/nfs-reject-request-dialog/nfs-reject-request-dialog.component';
import { NfsAdditionalMembersComponent } from './components/nfs-additional-members/nfs-additional-members.component';
import { NfsconfirmationdialogComponent } from './components/nfsconfirmationdialog/nfsconfirmationdialog.component';
import { DialogComponent } from './components/common/dialog/dialog.component';

// Import services
import { AuthenticationService } from './core/services/authentication.service';
import { AppConfigService } from './core/services/app-config.service';
import { DataService } from './core/services/data-service.service';
import { LoadingService } from './core/services/loading.service';
import { RepositoryService } from './core/services/repository.service';
import { UtilityService } from './core/services/utility.service';
import { DocContributeService } from './core/services/doc-contribute.service';
import { CustomFilterService } from './core/services/custom-filter.service';

// Import routes
import { routes } from './app.routes';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    DashboardComponent,
    MyNfsComponent,
    NfsCollaboratorComponent,
    NfsAddCollaboratorComponent,
    NfsMembersAdditionalInfoComponent,
    NfsRejectRequestDialogComponent,
    NfsAdditionalMembersComponent,
    NfsconfirmationdialogComponent,
    DialogComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forRoot(routes),
    HttpClientModule,
    BrowserAnimationsModule,
    // Material modules commented out due to version mismatch
    // MatTooltipModule,
    // MatDialogModule,
    // MatButtonModule,
    // MatFormFieldModule,
    // MatInputModule,
    // MatSelectModule,
    // MatCheckboxModule,
    MultiSelectModule,
    DropDownListModule,
    DropDownTreeModule,
    ClipboardModule
  ],
  providers: [
    { provide: DOCUMENT, useValue: document },
    AuthenticationService,
    AppConfigService,
    DataService,
    LoadingService,
    RepositoryService,
    UtilityService,
    DocContributeService,
    CustomFilterService,
    CheckBoxSelectionService,
    ToolbarService,
    LinkService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
