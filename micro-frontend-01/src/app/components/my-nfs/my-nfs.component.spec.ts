import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { MyNfsComponent } from './my-nfs.component';

describe('MyNfsComponent', () => {
  let component: MyNfsComponent;
  let fixture: ComponentFixture<MyNfsComponent>;
  let mockActivatedRoute: any;

  beforeEach(async () => {
    mockActivatedRoute = {
      params: of({ id: '1' })
    };

    await TestBed.configureTestingModule({
      imports: [MyNfsComponent, ReactiveFormsModule],
      providers: [
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MyNfsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values', () => {
    expect(component.nfsForm.get('multiSelect')?.value).toEqual([]);
    expect(component.nfsForm.get('dropDownList')?.value).toBe('');
    expect(component.nfsComponent.get('dropDownTree')?.value).toBe('');
    expect(component.nfsForm.get('autoComplete')?.value).toBe('');
  });

  it('should have required form controls', () => {
    expect(component.nfsForm.contains('multiSelect')).toBeTruthy();
    expect(component.nfsForm.contains('dropDownList')).toBeTruthy();
    expect(component.nfsForm.contains('dropDownTree')).toBeTruthy();
    expect(component.nfsForm.contains('autoComplete')).toBeTruthy();
  });

  it('should reset form when resetForm is called', () => {
    component.nfsForm.patchValue({
      multiSelect: ['1', '2'],
      dropDownList: 'item1',
      dropDownTree: '1',
      autoComplete: 'test'
    });

    component.resetForm();

    expect(component.nfsForm.get('multiSelect')?.value).toEqual([]);
    expect(component.nfsForm.get('dropDownList')?.value).toBe('');
    expect(component.nfsForm.get('dropDownTree')?.value).toBe('');
    expect(component.nfsForm.get('autoComplete')?.value).toBe('');
    expect(component.showFormData).toBeFalsy();
  });

  it('should show form data when form is submitted and valid', () => {
    component.nfsForm.patchValue({
      multiSelect: ['1'],
      dropDownList: 'item1',
      dropDownTree: '1',
      autoComplete: 'test'
    });

    component.onSubmit();

    expect(component.showFormData).toBeTruthy();
  });

  it('should mark form as touched when submitted and invalid', () => {
    spyOn(component as any, 'markFormGroupTouched');
    
    component.nfsForm.patchValue({
      multiSelect: [],
      dropDownList: '',
      dropDownTree: '',
      autoComplete: ''
    });

    component.onSubmit();

    expect(component['markFormGroupTouched']).toHaveBeenCalled();
  });

  it('should have mock data for Syncfusion components', () => {
    expect(component.multiSelectData).toBeDefined();
    expect(component.multiSelectData.length).toBeGreaterThan(0);
    
    expect(component.dropDownData).toBeDefined();
    expect(component.dropDownData.length).toBeGreaterThan(0);
    
    expect(component.treeData).toBeDefined();
    expect(component.treeData.length).toBeGreaterThan(0);
  });

  it('should unsubscribe from subscriptions on destroy', () => {
    spyOn(component['destroy$'], 'next');
    spyOn(component['destroy$'], 'complete');
    
    component.ngOnDestroy();
    
    expect(component['destroy$'].next).toHaveBeenCalled();
    expect(component['destroy$'].complete).toHaveBeenCalled();
  });
});
