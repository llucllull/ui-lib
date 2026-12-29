import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CLOUDINARY_CLOUD_NAME } from '@lluc_llull/ui-lib/mapper';
import { UiImageComponent } from './ui-image.component';

describe('UiImageComponent', () => {
  let component: UiImageComponent;
  let fixture: ComponentFixture<UiImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiImageComponent],
      providers: [{ provide: CLOUDINARY_CLOUD_NAME, useValue: 'demo' }],
    }).compileComponents();
    fixture = TestBed.createComponent(UiImageComponent);
    component = fixture.componentInstance;
  });

  const imgEl = () => fixture.nativeElement.querySelector('img') as HTMLImageElement;

  it('renders a lazy native img with a Cloudinary srcset and aspect ratio', () => {
    component.publicId = 'sample';
    component.width = 16;
    component.height = 9;
    fixture.detectChanges();
    const img = imgEl();
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('fetchpriority')).toBeNull();
    expect(img.getAttribute('srcset')!.split(', ')).toHaveLength(8);
    expect(img.getAttribute('srcset')).toMatch(/c_limit,w_320\/sample\S* 320w/);
    expect(img.getAttribute('src')).toContain('c_limit,w_1280/sample');
    expect(img.getAttribute('sizes')).toBe('100vw');
    expect(img.getAttribute('srcset')).not.toContain('_a=');
    expect(component.aspectRatioStyle).toBe('16 / 9');
  });

  it('loads eagerly with high priority when eager is enabled', () => {
    component.publicId = 'sample';
    component.eager = true;
    component.sizes = '50vw';
    component.alt = 'Portada';
    fixture.detectChanges();
    const img = imgEl();
    expect(img.getAttribute('loading')).toBe('eager');
    expect(img.getAttribute('fetchpriority')).toBe('high');
    expect(img.getAttribute('sizes')).toBe('50vw');
    expect(img.alt).toBe('Portada');
    expect(component.aspectRatioStyle).toBeNull();
  });

  it('prefers the explicit cloud name over the injected one', () => {
    component.publicId = 'sample';
    component.cloudName = 'explicit-cloud';
    fixture.detectChanges();
    expect(component.img!.toURL()).toContain('explicit-cloud');
    expect(imgEl().getAttribute('srcset')).toContain('explicit-cloud');
  });

  it('warns and leaves the image uninitialized without a cloud name', () => {
    const warn = vi.spyOn(console, 'warn');
    const imageWithoutCloud = new UiImageComponent(undefined);
    imageWithoutCloud.publicId = 'sample';
    imageWithoutCloud.ngOnInit();
    expect(imageWithoutCloud.img).toBeUndefined();
    expect(warn).toHaveBeenCalled();
  });
});
