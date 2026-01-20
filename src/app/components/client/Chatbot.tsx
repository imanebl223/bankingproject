import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { MessageCircle, Send, Bot, User } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  langue: string;
}

const faqData: Record<string, { question: string; answer: string }[]> = {
  fr: [
    {
      question: 'Comment ouvrir un compte ?',
      answer: 'Vous pouvez ouvrir un compte en vous inscrivant sur notre plateforme. Cliquez sur "Créer un compte" et suivez les étapes.',
    },
    {
      question: 'Comment faire un virement ?',
      answer: 'Allez dans le menu "Virement", sélectionnez votre compte source, entrez le compte destinataire et le montant.',
    },
    {
      question: 'Comment déclarer une carte perdue ?',
      answer: 'Rendez-vous dans "Mes Cartes", sélectionnez la carte concernée et cliquez sur "Déclarer perte".',
    },
    {
      question: 'Comment demander un crédit ?',
      answer: 'Accédez à la section "Crédit", remplissez le formulaire avec vos informations financières pour obtenir un score instantané.',
    },
  ],
  en: [
    {
      question: 'How to open an account?',
      answer: 'You can open an account by signing up on our platform. Click "Create account" and follow the steps.',
    },
    {
      question: 'How to make a transfer?',
      answer: 'Go to the "Transfer" menu, select your source account, enter the recipient account and amount.',
    },
    {
      question: 'How to declare a lost card?',
      answer: 'Go to "My Cards", select the card and click "Declare lost".',
    },
    {
      question: 'How to apply for credit?',
      answer: 'Access the "Credit" section, fill out the form with your financial information to get an instant score.',
    },
  ],
  ar: [
    {
      question: 'كيف أفتح حساباً؟',
      answer: 'يمكنك فتح حساب عن طريق التسجيل على منصتنا. انقر على "إنشاء حساب" واتبع الخطوات.',
    },
    {
      question: 'كيف أقوم بتحويل؟',
      answer: 'انتقل إلى قائمة "التحويل"، اختر حسابك المصدر، أدخل الحساب المستلم والمبلغ.',
    },
    {
      question: 'كيف أعلن عن فقدان البطاقة؟',
      answer: 'انتقل إلى "بطاقاتي"، اختر البطاقة المعنية وانقر على "الإبلاغ عن الفقدان".',
    },
    {
      question: 'كيف أطلب قرضاً؟',
      answer: 'ادخل إلى قسم "القرض"، املأ النموذج بمعلوماتك المالية للحصول على درجة فورية.',
    },
  ],
  darija: [
    {
      question: 'كيفاش نفتح كومبت؟',
      answer: 'يمكنك تسجل فالبلاصة ديالنا. كليكي على "إنشاء حساب" وتبع الخطوات.',
    },
    {
      question: 'كيفاش ندير تحويل؟',
      answer: 'مشي ل"التحويل"، اختار الكومبت ديالك، دخل الكومبت لي غادي تحول ليه والفلوس.',
    },
    {
      question: 'كيفاش نعلن على كارط ضايع؟',
      answer: 'مشي ل"الكروط ديالي"، اختار الكارط ودير "تصريح بالضياع".',
    },
    {
      question: 'كيفاش نطلب كريدي؟',
      answer: 'مشي ل"القرض"، عمر الفورميلير بالمعلومات ديالك باش تحصل على النقطة.',
    },
  ],
};

export function Chatbot() {
  const [langue, setLangue] = useState('fr');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: langue === 'fr' ? 'Bonjour! Comment puis-je vous aider aujourd\'hui?' :
            langue === 'en' ? 'Hello! How can I help you today?' :
            langue === 'ar' ? 'مرحباً! كيف يمكنني مساعدتك اليوم؟' :
            'السلام عليكم! كيفاش نقدر نعاونك؟',
      langue,
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputMessage,
      langue,
    };

    // Recherche dans la FAQ
    const faq = faqData[langue] || faqData.fr;
    const matchedFaq = faq.find((item) =>
      inputMessage.toLowerCase().includes(item.question.toLowerCase().split(' ')[0])
    );

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: matchedFaq
        ? matchedFaq.answer
        : langue === 'fr'
        ? 'Je n\'ai pas compris votre question. Vous pouvez consulter notre FAQ ou contacter notre service client.'
        : langue === 'en'
        ? 'I didn\'t understand your question. You can check our FAQ or contact customer service.'
        : langue === 'ar'
        ? 'لم أفهم سؤالك. يمكنك الاطلاع على الأسئلة الشائعة أو الاتص��ل بخدمة العملاء.'
        : 'ما فهمتش السؤال ديالك. تقدر تشوف الأسئلة الشائعة أو تتصل بخدمة الزبناء.',
      langue,
    };

    setMessages([...messages, userMessage, botResponse]);
    setInputMessage('');
  };

  const handleFaqClick = (faqItem: { question: string; answer: string }) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: faqItem.question,
      langue,
    };

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: faqItem.answer,
      langue,
    };

    setMessages([...messages, userMessage, botResponse]);
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* FAQ */}
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Questions Fréquentes</CardTitle>
          <CardDescription>Cliquez pour poser une question</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {(faqData[langue] || faqData.fr).map((faq, index) => (
            <Button
              key={index}
              variant="outline"
              className="w-full text-left justify-start h-auto py-3"
              onClick={() => handleFaqClick(faq)}
            >
              <MessageCircle className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="text-sm">{faq.question}</span>
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Chat */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <CardTitle>Assistant Bancaire</CardTitle>
                <CardDescription>Chatbot multilingue</CardDescription>
              </div>
            </div>
            <Select value={langue} onValueChange={setLangue}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ar">العربية</SelectItem>
                <SelectItem value="darija">Darija</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          <ScrollArea className="h-96 pr-4 mb-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`flex items-start space-x-2 max-w-[80%] ${
                      message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.sender === 'bot' ? 'bg-blue-100' : 'bg-green-100'
                      }`}
                    >
                      {message.sender === 'bot' ? (
                        <Bot className="w-4 h-4 text-blue-600" />
                      ) : (
                        <User className="w-4 h-4 text-green-600" />
                      )}
                    </div>
                    <div
                      className={`p-3 rounded-lg ${
                        message.sender === 'bot'
                          ? 'bg-gray-100 text-gray-900'
                          : 'bg-gradient-to-r from-blue-600 to-green-600 text-white'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="flex space-x-2">
            <Input
              placeholder={
                langue === 'fr'
                  ? 'Posez votre question...'
                  : langue === 'en'
                  ? 'Ask your question...'
                  : langue === 'ar'
                  ? 'اطرح سؤالك...'
                  : 'اسأل السؤال ديالك...'
              }
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button onClick={handleSendMessage} className="bg-gradient-to-r from-blue-600 to-green-600">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
