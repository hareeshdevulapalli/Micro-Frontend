import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NfsCollaboratorComponent, Collaborator } from './nfs-collaborator.component';

describe('NfsCollaboratorComponent', () => {
  let component: NfsCollaboratorComponent;
  let fixture: ComponentFixture<NfsCollaboratorComponent>;

  const mockCollaborator: Collaborator = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'admin',
    status: 'active'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NfsCollaboratorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NfsCollaboratorComponent);
    component = fixture.componentInstance;
    component.collaborator = mockCollaborator;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display collaborator information', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('h4').textContent).toContain('John Doe');
    expect(compiled.querySelector('p').textContent).toContain('john.doe@example.com');
    expect(compiled.querySelector('.role').textContent).toContain('admin');
  });

  it('should display correct status', () => {
    const compiled = fixture.nativeElement;
    const statusElement = compiled.querySelector('.status');
    expect(statusElement.textContent).toContain('Active');
    expect(statusElement.classList).toContain('status-active');
  });

  it('should generate correct initials', () => {
    expect(component.getInitials('John Doe')).toBe('JD');
    expect(component.getInitials('Jane Smith Wilson')).toBe('JSW');
    expect(component.getInitials('SingleName')).toBe('S');
  });

  it('should generate consistent avatar colors', () => {
    const color1 = component.getAvatarColor('John Doe');
    const color2 = component.getAvatarColor('John Doe');
    expect(color1).toBe(color2);
    expect(color1).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it('should emit edit event when edit button is clicked', () => {
    spyOn(component.edit, 'emit');
    const editButton = fixture.nativeElement.querySelector('.btn-outline');
    editButton.click();
    expect(component.edit.emit).toHaveBeenCalledWith(mockCollaborator);
  });

  it('should emit remove event when remove button is clicked', () => {
    spyOn(component.remove, 'emit');
    const removeButton = fixture.nativeElement.querySelector('.btn-danger');
    removeButton.click();
    expect(component.remove.emit).toHaveBeenCalledWith('1');
  });

  it('should handle different status types', () => {
    component.collaborator = { ...mockCollaborator, status: 'inactive' };
    fixture.detectChanges();
    
    const statusElement = fixture.nativeElement.querySelector('.status');
    expect(statusElement.classList).toContain('status-inactive');
    expect(statusElement.textContent).toContain('Inactive');

    component.collaborator = { ...mockCollaborator, status: 'pending' };
    fixture.detectChanges();
    
    expect(statusElement.classList).toContain('status-pending');
    expect(statusElement.textContent).toContain('Pending');
  });
});
