from django.contrib import messages
from django.shortcuts import redirect, render

from .forms import ContactForm


def contact_view(request):
    form = ContactForm(request.POST or None)

    if request.method == 'POST' and form.is_valid():
        if not form.cleaned_data['website']:
            form.save()
        messages.success(request, 'پیام شما با موفقیت ارسال شد ✅')
        return redirect('contact')

    return render(request, 'contact.html', {'form': form})
