from django import forms

from .models import Contact


class ContactForm(forms.ModelForm):
    website = forms.CharField(required=False)

    class Meta:
        model = Contact
        fields = ['name', 'email', 'message']
        error_messages = {
            'name': {'required': 'نام را وارد کنید.', 'max_length': 'نام خیلی طولانی است.'},
            'email': {'required': 'ایمیل را وارد کنید.', 'invalid': 'ایمیل معتبر نیست.'},
            'message': {'required': 'متن پیام را بنویسید.'},
        }
