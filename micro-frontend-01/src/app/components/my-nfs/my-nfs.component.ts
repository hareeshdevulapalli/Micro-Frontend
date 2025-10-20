import { Component, OnInit, OnDestroy, ViewChild, Input, ElementRef, TemplateRef } from '@angular/core';
import { AuthenticationService, AppUserDTO } from '../../core/services/authentication.service';
import { AppConfigService, KeyValuePair, AppConfigDTO } from '../../core/services/app-config.service';
import { DataService } from '../../core/services/data-service.service';
import { LoadingService } from '../../core/services/loading.service';
import { RepositoryService } from '../../core/services/repository.service';
import { DialogComponent } from '../common/dialog/dialog.component';
// import { MatDialog, MatDialogRef } from '@angular/material/dialog'; // Commented out due to Material version issues
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormValidator } from '@syncfusion/ej2-inputs';
import { Subject, Subscription } from 'rxjs';
import { 
  MultiSelectComponent, 
  DropDownListComponent, 
  DropDownTreeComponent,
  CheckBoxSelectionService
} from '@syncfusion/ej2-angular-dropdowns';
import { AutoComplete } from '@syncfusion/ej2-dropdowns';
import { ToolbarService, LinkService, PasteCleanupSettingsModel } from '@syncfusion/ej2-angular-richtexteditor';
import { Query } from '@syncfusion/ej2-data';
import { ADUserDTONFS, ELibGetRequestResponse, HttpResponseMessage, HttpElibResponseMessage, ElibDTO, HttpRequestResponseMessage, SortInfo, RequestSubType, RequestType, IndustryGroup } from '../../shared/models/e-library.model';
import { UtilityService } from '../../core/services/utility.service';
import { orderBy } from 'lodash';
import * as moment from 'moment';
import { NegativeNewsRunDTO } from '../../shared/models/negative-news-run-dto.model';
import { NfsDTO, NfsDashboardEntry, NfsApprovalDashboardEntry, NfsApproveDashboardRequest, HttpNfsResponseMessage, HttpNfsCountryResponseMessage, HttpNfsUserSearchRequest } from '../../shared/models/nfs-dto.model';
// import { MatTooltip } from '@angular/material/tooltip'; // Commented out due to Material version issues
import { DocContributeService } from '../../core/services/doc-contribute.service';
import { CustomFilterService } from '../../core/services/custom-filter.service';
import { FiltersDataDTO } from '../../shared/models/option-list.model';
import { NfsRejectRequestDialogComponent } from '../nfs-reject-request-dialog/nfs-reject-request-dialog.component';
import { NfsAdditionalMembersComponent } from '../nfs-additional-members/nfs-additional-members.component';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';
import { NfsCollaboratorComponent } from '../nfs-collaborator/nfs-collaborator.component';
import { NfsAddCollaboratorComponent } from '../nfs-add-collaborator/nfs-add-collaborator.component';
import { Clipboard } from '@angular/cdk/clipboard';
import { NfsconfirmationdialogComponent } from '../nfsconfirmationdialog/nfsconfirmationdialog.component';
import { RouterPath } from '../../shared/models/routerPath.model';
import { NfsMembersAdditionalInfoComponent } from '../nfs-members-additional-info/nfs-members-additional-info.component';
// import {event} from 'jquery'; // Commented out as it might cause issues
import { ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-my-nfs',
  standalone: false,
  templateUrl: './my-nfs.component.html',
  styleUrls: ['./my-nfs.component.scss']
})
export class MyNfsComponent implements OnInit, OnDestroy {
  nfsForm: FormGroup;
  private destroy$ = new Subject<void>();
  private subscriptions: Subscription[] = [];

  // Mock data for Syncfusion components
  multiSelectData: any[] = [
    { text: 'Option 1', value: '1' },
    { text: 'Option 2', value: '2' },
    { text: 'Option 3', value: '3' },
    { text: 'Option 4', value: '4' },
    { text: 'Option 5', value: '5' }
  ];

  dropDownData: any[] = [
    { text: 'Item 1', value: 'item1' },
    { text: 'Item 2', value: 'item2' },
    { text: 'Item 3', value: 'item3' },
    { text: 'Item 4', value: 'item4' }
  ];

  dropDownFields: any = {
    text: 'text',
    value: 'value'
  };

  treeData: any[] = [
    {
      id: 1,
      name: 'Parent 1',
      hasChild: true,
      expanded: true,
      child: [
        { id: 2, name: 'Child 1' },
        { id: 3, name: 'Child 2' }
      ]
    },
    {
      id: 4,
      name: 'Parent 2',
      hasChild: true,
      child: [
        { id: 5, name: 'Child 3' },
        { id: 6, name: 'Child 4' }
      ]
    }
  ];

  treeFields: any = {
    dataSource: this.treeData,
    value: 'id',
    text: 'name',
    child: 'child'
  };

  showFormData = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    // private dialog: MatDialog, // Commented out due to Material version issues
    private clipboard: Clipboard,
    private authenticationService: AuthenticationService,
    private appConfigService: AppConfigService,
    private dataService: DataService,
    private loadingService: LoadingService,
    private repositoryService: RepositoryService,
    private utilityService: UtilityService,
    private docContributeService: DocContributeService,
    private customFilterService: CustomFilterService
  ) {
    this.nfsForm = new FormGroup({
      multiSelect: new FormControl([]),
      dropDownList: new FormControl(''),
      dropDownTree: new FormControl(''),
      autoComplete: new FormControl('')
    });
  }

  ngOnInit(): void {
    // Initialize FormValidator
    const formValidator = new FormValidator('#nfsForm', {
      rules: {
        'multiSelect': { required: true },
        'dropDownList': { required: true },
        'dropDownTree': { required: true },
        'autoComplete': { required: true }
      }
    });

    // Subscribe to form changes
    const formSubscription = this.nfsForm.valueChanges.subscribe(value => {
      console.log('Form value changed:', value);
    });
    this.subscriptions.push(formSubscription);

    // Subscribe to route parameters
    const routeSubscription = this.route.params.subscribe(params => {
      console.log('Route params:', params);
    });
    this.subscriptions.push(routeSubscription);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    
    // Unsubscribe from all subscriptions
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  onSubmit(): void {
    if (this.nfsForm.valid) {
      console.log('Form submitted:', this.nfsForm.value);
      this.showFormData = true;
    } else {
      console.log('Form is invalid');
      this.markFormGroupTouched();
    }
  }

  resetForm(): void {
    this.nfsForm.reset();
    this.showFormData = false;
  }

  private markFormGroupTouched(): void {
    Object.keys(this.nfsForm.controls).forEach(key => {
      const control = this.nfsForm.get(key);
      control?.markAsTouched();
    });
  }
}
