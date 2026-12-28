import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormFieldComponent } from './form-field/form-field.component';
import { FormInputComponent } from './form-input/form-input.component';
import { FormSelectComponent } from './form-select/form-select.component';
import { FormTextareaComponent } from './form-textarea/form-textarea.component';
import { FormToggleComponent } from './form-toggle/form-toggle.component';

@Component({
    standalone: true,
    imports: [
        ReactiveFormsModule,
        FormFieldComponent,
        FormInputComponent,
        FormTextareaComponent,
        FormSelectComponent,
        FormToggleComponent,
    ],
    template: `
        <lib-form-field controlId="f-input" label="Nombre">
            <lib-form-input id="f-input" [formControl]="input" />
        </lib-form-field>
        <lib-form-field controlId="f-textarea" label="Mensaje">
            <lib-form-textarea id="f-textarea" [formControl]="textarea" />
        </lib-form-field>
        <lib-form-field controlId="f-select" label="Tipo">
            <lib-form-select id="f-select" [formControl]="select" [options]="options" />
        </lib-form-field>
        <lib-form-toggle id="f-toggle" [formControl]="toggle">Acepto</lib-form-toggle>
    `,
})
class HostComponent {
    input = new FormControl('');
    textarea = new FormControl('');
    select = new FormControl('');
    toggle = new FormControl(false);
    options = [{ label: 'Web', value: 'web' }];
}

describe('Form controls', () => {
    let root: HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        root = fixture.nativeElement;
    });

    it.each(['f-input', 'f-textarea', 'f-select', 'f-toggle'])(
        'el id %s solo existe en el control nativo (no en el host)',
        (id) => {
            const matches = root.querySelectorAll(`#${id}`);
            expect(matches.length).toBe(1);
            expect(['INPUT', 'TEXTAREA', 'SELECT']).toContain(matches[0].tagName);
        },
    );

    it.each(['f-input', 'f-textarea', 'f-select'])('el label de %s apunta al control nativo', (id) => {
        const label = root.querySelector<HTMLLabelElement>(`label[for="${id}"]`);
        expect(label?.control?.id).toBe(id);
    });
});
