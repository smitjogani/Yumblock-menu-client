import { Component, OnInit } from '@angular/core';
import { AiService } from '../services/ai.service';
import { MenuService, MenuItem } from '../services/menu.service';
import { NavController, ToastController, LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-create-item',
  templateUrl: './create-item.page.html',
  styleUrls: ['./create-item.page.scss'],
  standalone: false
})
export class CreateItemPage implements OnInit {
  userInput = '';

  // Form Data
  title = '';
  description = '';
  price: number | null = null;
  imageUrl = 'assets/images/default-food.png';

  isGenerated = false;
  isProcessing = false;

  constructor(
    private aiService: AiService,
    private menuService: MenuService,
    private navCtrl: NavController,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController
  ) { }

  ngOnInit() {
  }

  async processText() {
    if (!this.userInput.trim()) return;

    this.isProcessing = true;
    const loading = await this.loadingCtrl.create({
      message: 'Consulting the Chef AI...',
    });
    await loading.present();

    this.aiService.processText(this.userInput).subscribe({
      next: (response) => {
        const data = response.data; // key fix: access nested data object
        this.title = data.title;
        this.description = data.description;
        this.price = data.price;
        // Keep default image or try to generate one immediately? Let's verify text first.
        this.isGenerated = true; // Show form

        // Auto-generate image by default using the specific keyword if available, otherwise description
        const imagePrompt = data.imageKeyword ? data.imageKeyword : data.description;
        this.generateAiImage(imagePrompt);

        loading.dismiss();
        this.isProcessing = false;
      },
      error: (err) => {
        console.error(err);
        this.showToast('Failed to process text', 'danger');
        loading.dismiss();
        this.isProcessing = false;
      }
    });

  }

  async generateAiImage(promptOverride?: string) {
    const prompt = promptOverride || this.description;
    if (!prompt) return;

    const loading = await this.loadingCtrl.create({
      message: 'Painting your dish...',
    });
    await loading.present();

    this.aiService.generateImage(prompt).subscribe({
      next: (response) => {
        this.imageUrl = response.data.url;
        loading.dismiss();
      },
      error: (e) => {
        this.showToast('Failed to generate image', 'danger');
        loading.dismiss();
      }
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.imageUrl = reader.result as string;
      };
    }
  }

  saveItem() {
    if (!this.title || !this.price) {
      this.showToast('Title and Price are required', 'warning');
      return;
    }

    const newItem: MenuItem = {
      title: this.title,
      description: this.description,
      price: this.price,
      currency: 'USD',
      imageUrl: this.imageUrl
    };

    this.menuService.createMenuItem(newItem).subscribe({
      next: () => {
        this.showToast('Menu Item Saved!');
        this.navCtrl.navigateBack('/home');
      },
      error: (e) => {
        this.showToast('Error saving item', 'danger');
      }
    });
  }

  handleImageError() {
    this.imageUrl = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';
  }

  async showToast(msg: string, color: string = 'success') {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color: color,
      position: 'top'
    });
    toast.present();
  }
}
