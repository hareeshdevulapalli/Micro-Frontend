import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NfsMembersAdditionalInfoComponent, MemberAdditionalInfo } from './nfs-members-additional-info.component';

describe('NfsMembersAdditionalInfoComponent', () => {
  let component: NfsMembersAdditionalInfoComponent;
  let fixture: ComponentFixture<NfsMembersAdditionalInfoComponent>;

  const mockMemberInfo: MemberAdditionalInfo = {
    id: '1',
    memberId: 'member-123',
    department: 'Engineering',
    phoneNumber: '+1234567890',
    location: 'New York Office',
    notes: 'Senior developer with 5 years experience',
    emergencyContact: 'Jane Doe +1987654321',
    skills: ['Angular', 'TypeScript', 'Node.js'],
    certifications: ['AWS Certified', 'Scrum Master']
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NfsMembersAdditionalInfoComponent, ReactiveFormsModule, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NfsMembersAdditionalInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty form when no memberInfo provided', () => {
    expect(component.infoForm.get('department')?.value).toBe('');
    expect(component.skills).toEqual([]);
    expect(component.certifications).toEqual([]);
  });

  it('should populate form when memberInfo is provided', () => {
    component.memberInfo = mockMemberInfo;
    component.ngOnInit();
    
    expect(component.infoForm.get('department')?.value).toBe('Engineering');
    expect(component.infoForm.get('phoneNumber')?.value).toBe('+1234567890');
    expect(component.skills).toEqual(['Angular', 'TypeScript', 'Node.js']);
    expect(component.certifications).toEqual(['AWS Certified', 'Scrum Master']);
  });

  it('should have required validators on required fields', () => {
    const departmentControl = component.infoForm.get('department');
    const locationControl = component.infoForm.get('location');
    const emergencyContactControl = component.infoForm.get('emergencyContact');

    expect(departmentControl?.hasError('required')).toBeTruthy();
    expect(locationControl?.hasError('required')).toBeTruthy();
    expect(emergencyContactControl?.hasError('required')).toBeTruthy();
  });

  it('should validate phone number format', () => {
    const phoneControl = component.infoForm.get('phoneNumber');
    
    phoneControl?.setValue('invalid-phone');
    expect(phoneControl?.hasError('pattern')).toBeTruthy();
    
    phoneControl?.setValue('+1234567890');
    expect(phoneControl?.hasError('pattern')).toBeFalsy();
  });

  it('should add skill when addSkill is called', () => {
    component.newSkill = 'React';
    component.addSkill();
    
    expect(component.skills).toContain('React');
    expect(component.newSkill).toBe('');
  });

  it('should not add duplicate skills', () => {
    component.skills = ['Angular'];
    component.newSkill = 'Angular';
    component.addSkill();
    
    expect(component.skills).toEqual(['Angular']);
  });

  it('should remove skill when removeSkill is called', () => {
    component.skills = ['Angular', 'React', 'Vue'];
    component.removeSkill(1);
    
    expect(component.skills).toEqual(['Angular', 'Vue']);
  });

  it('should add certification when addCertification is called', () => {
    component.newCertification = 'AWS Certified';
    component.addCertification();
    
    expect(component.certifications).toContain('AWS Certified');
    expect(component.newCertification).toBe('');
  });

  it('should remove certification when removeCertification is called', () => {
    component.certifications = ['AWS', 'Azure', 'GCP'];
    component.removeCertification(1);
    
    expect(component.certifications).toEqual(['AWS', 'GCP']);
  });

  it('should emit infoSaved when form is valid and submitted', () => {
    spyOn(component.infoSaved, 'emit');
    
    component.infoForm.patchValue({
      department: 'Engineering',
      phoneNumber: '+1234567890',
      location: 'New York',
      emergencyContact: 'John Doe +1987654321'
    });
    component.skills = ['Angular'];
    
    component.onSave();
    
    expect(component.infoSaved.emit).toHaveBeenCalled();
  });

  it('should not emit infoSaved when form is invalid', () => {
    spyOn(component.infoSaved, 'emit');
    
    component.infoForm.patchValue({
      department: '',
      location: '',
      emergencyContact: ''
    });
    component.skills = [];
    
    component.onSave();
    
    expect(component.infoSaved.emit).not.toHaveBeenCalled();
  });

  it('should emit cancelled when cancel is clicked', () => {
    spyOn(component.cancelled, 'emit');
    
    component.onCancel();
    
    expect(component.cancelled.emit).toHaveBeenCalled();
  });

  it('should return correct field errors', () => {
    const departmentControl = component.infoForm.get('department');
    departmentControl?.markAsTouched();
    departmentControl?.setValue('');
    
    expect(component.getFieldError('department')).toBe('Department is required');
    
    departmentControl?.setValue('A');
    expect(component.getFieldError('department')).toBe('Department must be at least 2 characters long');
    
    const phoneControl = component.infoForm.get('phoneNumber');
    phoneControl?.markAsTouched();
    phoneControl?.setValue('invalid-phone');
    
    expect(component.getFieldError('phoneNumber')).toBe('Please enter a valid phone number');
  });

  it('should return false for isFormValid when no skills are present', () => {
    component.infoForm.patchValue({
      department: 'Engineering',
      location: 'New York',
      emergencyContact: 'John Doe'
    });
    component.skills = [];
    
    expect(component.isFormValid()).toBeFalsy();
  });

  it('should return true for isFormValid when form is valid and skills are present', () => {
    component.infoForm.patchValue({
      department: 'Engineering',
      location: 'New York',
      emergencyContact: 'John Doe'
    });
    component.skills = ['Angular'];
    
    expect(component.isFormValid()).toBeTruthy();
  });

  it('should handle addSkillOnEnter event', () => {
    const event = new KeyboardEvent('keyup', { key: 'Enter' });
    spyOn(component, 'addSkill');
    spyOn(event, 'preventDefault');
    
    component.addSkillOnEnter(event);
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(component.addSkill).toHaveBeenCalled();
  });

  it('should handle addCertificationOnEnter event', () => {
    const event = new KeyboardEvent('keyup', { key: 'Enter' });
    spyOn(component, 'addCertification');
    spyOn(event, 'preventDefault');
    
    component.addCertificationOnEnter(event);
    
    expect(event.preventDefault).toHaveBeenCalled();
    expect(component.addCertification).toHaveBeenCalled();
  });

  it('should update form when memberInfo changes', () => {
    component.memberInfo = mockMemberInfo;
    component.ngOnChanges({
      memberInfo: {
        currentValue: mockMemberInfo,
        previousValue: null,
        firstChange: true,
        isFirstChange: () => true
      }
    });
    
    expect(component.infoForm.get('department')?.value).toBe('Engineering');
    expect(component.skills).toEqual(['Angular', 'TypeScript', 'Node.js']);
  });
});
