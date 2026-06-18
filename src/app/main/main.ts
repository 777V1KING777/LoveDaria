import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';

interface Memory {
  type: 'photo' | 'video' | 'text';
  content: string;
  side: 'left' | 'right' | 'center';
  title?: string;
  date?: string;
  description?: string;
}

interface SecretButton {
  id: number;
  top: string;
  left: string;
  emoji: string;
  message: string;
  isVisible: boolean;
  isClicked: boolean;
  delay: number;
}

interface FloatingHeart {
  delay: string;
  left: string;
  duration: string;
  fontSize: string;
  emoji: string;
}

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrls: ['./main.less']
})
export class MainComponent implements OnInit, OnDestroy {
  Math = Math;

  memories: Memory[] = [];
  daysTogether: number = 0;
  hoursTogether: number = 0;
  minutesTogether: number = 0;
  secondsTogether: number = 0;
  isScrolled: boolean = false;
  showLoveTexts: boolean = false;
  loveTextsVisible: boolean = false;
  isLeftTextExpanded: boolean = false;
  isRightTextExpanded: boolean = false;

  // ===== ПЛАВАЮЩИЕ СЕРДЕЧКИ (с предварительно сгенерированными значениями) =====
  floatingHearts: FloatingHeart[] = [];
  heartCount: number = 25;

  // ===== КОМПЛИМЕНТЫ =====
  compliments: string[] = [
    'Ты — самое прекрасное, что случилось со мной 💜',
    'Каждый день с тобой — это подарок 🎁',
    'Твоя улыбка согревает моё сердце ☀️',
    'Я люблю тебя больше жизни ❤️',
    'Ты — моя вселенная 🌟',
    'Спасибо, что ты есть у меня 🙏',
    'Твои глаза — моё вдохновение ✨',
    'Я бесконечно счастлив с тобой 💕',
    'Ты — лучшее, что со мной случилось 🌸',
    'Моё сердце бьётся только для тебя 💓',
    'Ты делаешь этот мир лучше 🌍',
    'Твоя доброта безгранична 🌊',
    'Ты — моя муза 🎨',
    'С тобой я становлюсь лучше 🌱',
    'Твоя красота ослепляет ✨',
    'Ты — мой самый тёплый сон 🌙',
    'Я горжусь тем, что ты у меня есть',
    'Твоя душа — самое красивое, что я видел 🌈',
    'Ты — моя вторая половинка 🧩',
    'Я хочу просыпаться рядом с тобой каждое утро 🌅',
    'Ты — моя самая большая радость 🎉',
    'Спасибо, что выбрала меня 💝',
    'Твоя поддержка бесценна 🛡️',
    'Ты — моя маленькая вселенная 🌌',
    'Я люблю каждую твою улыбку 😊',
    'Ты — мой талисман удачи 🍀',
    'С тобой я чувствую себя дома 🏠',
    'Ты — моя самая большая удача 🌟',
    'Твоя нежность исцеляет 💖'
  ];

  // ===== СЕКРЕТНЫЕ КНОПКИ С КОМПЛИМЕНТАМИ =====
  secretButtons: SecretButton[] = [];
  activeCompliment: string = '';
  showComplimentPopup: boolean = false;
  complimentTimeout: any = null;

  // ===== ДЛЯ СЧЁТЧИКА "Я ТЕБЯ ЛЮБЛЮ" =====
  loveCount: number = 0;
  loveAnimation: boolean = false;

  private timerInterval: any;

  // Текст Влада
  leftText: string = `Теперь, когда я полностью открыл мысли, я могу поделиться всем и сразу, а не вытягивать из себя что-то по чуть-чуть. 

За такое короткое время, мы много чего узнали и ещё много чего узнаем. Но то, что я знаю сейчас, меня просто переполняет от счастья. 

Во-первых, хочу сказать спасибо за всю поддержку, которую ты мне оказала и оказываешь. Ты много мне помогла в чём и создаёшь мне тепло в душе, чего я так давно не ощущал. Ты, наверное, единственная в моей жизни, кто так поддерживал меня из противоположного пола. До этого я таких не встречал. Я так рад судьбе за то, что она пересекла наши с тобой поддерживающие взаимоотношения, серьезно, это такая редкость... 

Во-вторых, я поражаюсь твоим внутренним, ооочень богатым миром, где мы смогли найти много общего, и ещё найдём, я в этом совсем не сомневаюсь) ты много чего знаешь, всегда позитивно мыслишь, готова выслушать и дать очень хороший совет. Другими словами, у тебя очень огромная и глубокая душа. Особенная... Её можно сравнить как... Просторный и светлый сад, где растут разные цветы, конкретно наши любимые). Ты полна тепла, доброты и вызываешь бурю эмоций, на это можно смотреть вечно...Твою поддержку можно представить как яркое солнце, которое согревает и освещает путь другим. 

А что говоря о твоей внешности... Здесь молчать тоже нельзя. Ты по-особенному восхитительна внешне. Я готов смотреть на те фотографии вечно и при этом понимать, что ты всё же за человек. Твоя красота сногсшибательна. Словно прекрасный цветок лилии, на который я очень долго смотрел в детстве. Словно Анемон, открытый для меня недавно, но так напоминает твой цвет волос. Уже честно, очень хочется увидеть тебя в платьях, дабы удивится твоей красоте и в таком стиле... Хотя что я говорю, ты прекрасна абсолютно в любом виде, начиная от естественного по утрам, заканчивая вечером, в каком-нибудь ресторане, накрасившись туда перед выходом. 

Ах да, твои глаза... Они подчёркивают твою красоту как нельзя кстати. Когда в них заглядываешь, я словно попадаю во что-то новое и неизведанное, но мне становится так тепло...

Я рад, что моя судьба свела меня с тобой, это определенно не зря...`;

  // Текст Дарьи
  rightText: string = `Я приехала в аэропорт, теперь могу спокойно ответить тебе. Влад, я даже не знаю что сказать, ты столько всего описал, что мне даже не верится, что это не сон. Мне очень приятно слышать от тебя такие чувственные слова. Я изначально не сомневалась, что ты хороший человек, но даже не подозревала о том, как ты хорошо подбираешь выражения. 

Насчет поддержки, могу сказать, что это отклик на твою искренность, ты заслуживаешь приятных слов и тем более, когда тебе тревожно или ты нервничаешь, ты поддерживал меня очень сильно, чему я была удивлена и поняла, что я могу точно также тебя поддерживать, зная, что ты это примешь. 

Твоя душа меня поразила просто как Большой Взрыв, ты знаешь много тем, в которые углублен очень сильно, так завораживает наблюдать как ты объясняешь то, что тебе нравится, такой контраст эмоций возникает, видя, как ты умеешь расслабляться и поднимать настроение окружающим тебя людям и как ты начинаешь быть серьезным и оберегающим. Честно, ты смог зажечь во мне мысль, что остались еще действительно хорошие молодые парни, которые осознают происходящее и могут прекрасно общаться с девушками, не воспринимая их только по половому признаку. 

Я не могу передать словами конечно полностью то, что чувствую, когда вижу тебя, но на твои глаза, которые невероятно похожи на красивейшие замерзшие озера с множеством рисунков, я бы смотрела вечно. Не смотря на такое холодное сравнение, они наполнены теплом и чистотой глубин твоей души и на этом фоне еще так прекрасна твоя улыбка, которая согревает сердце и душу. Твой приятный смех схож с музыкой, такой легкой, в своей степени даже успокаивающей. Я сама бесконечно рада, что нам удалось познакомиться и я очень надеюсь, что наши такие взаимоотношения продлятся еще долго, сквозь встречи друг с другом`;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.initFloatingHearts();
    this.calculateTimeTogether();
    this.loadMemories();
    this.initSecretButtons();
    setTimeout(() => this.checkVisibility(), 500);
    
    setTimeout(() => {
      this.showLoveTexts = true;
      setTimeout(() => {
        this.loveTextsVisible = true;
      }, 500);
    }, 1000);

    this.timerInterval = setInterval(() => {
      this.calculateTimeTogether();
    }, 1000);

    const savedLoveCount = localStorage.getItem('loveCount');
    if (savedLoveCount) {
      this.loveCount = parseInt(savedLoveCount, 10);
    }
  }

  ngOnDestroy() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    if (this.complimentTimeout) {
      clearTimeout(this.complimentTimeout);
    }
  }

  // ===== ИНИЦИАЛИЗАЦИЯ ПЛАВАЮЩИХ СЕРДЕЧЕК =====
  initFloatingHearts() {
    const emojis = ['💜', '❤️', '💕', '💗', '💖', '✨', '🌸'];
    for (let i = 0; i < this.heartCount; i++) {
      this.floatingHearts.push({
        delay: (Math.random() * 15).toString(),
        left: (Math.random() * 100).toString(),
        duration: (15 + Math.random() * 20).toString(),
        fontSize: (14 + Math.random() * 24).toString(),
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      });
    }
  }

  calculateTimeTogether() {
    const startDate = new Date(2025, 6, 8);
    const now = new Date();
    const diffMs = now.getTime() - startDate.getTime();
    
    this.daysTogether = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    this.hoursTogether = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    this.minutesTogether = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    this.secondsTogether = Math.floor((diffMs % (1000 * 60)) / 1000);
  }

  loadMemories() {
    this.memories = [
      {
        type: 'photo',
        content: 'assets/photos/photo_1.JPG',
        side: 'left',
        title: 'Наши первые фотографии❤️'
      },
      {
        type: 'photo',
        content: 'assets/photos/photo_2.jpg',
        side: 'right',
        title: 'Наши первые фотографии❤️'
      },
      {
        type: 'video',
        content: 'assets/videos/video_1.mp4',
        side: 'left',
        title: 'Я считаю, это лучшее видео за год наших отношений💜'
      },
      {
        type: 'video',
        content: 'assets/videos/video_2.mp4',
        side: 'right',
        title: 'А тут мы готовим 😄'
      },
      {
        type: 'photo',
        content: 'assets/photos/photo_3.jpg',
        side: 'left',
        title: 'Мы тут такие красивые🌸'
      },
      {
        type: 'photo',
        content: 'assets/photos/photo_4.jpg',
        side: 'right',
        title: 'А здесь мы очень милые☀️'
      },
      {
        type: 'video',
        content: 'assets/videos/video_3.mp4',
        side: 'left',
        title: 'Здесь мы домашние и тоже готовим)😊'
      },
      {
        type: 'photo',
        content: 'assets/photos/photo_5.jpg',
        side: 'right',
        title: 'Прекрасное фото - прекрасные мы💕'
      },
      {
        type: 'photo',
        content: 'assets/photos/photo_6.jpg',
        side: 'left',
        title: 'Незабываемый поцелуй✨'
      },
      {
        type: 'text',
        content: 'А так же куда не без забавных моментов 😄',
        side: 'center'
      },
      {
        type: 'video',
        content: 'assets/videos/video_4.mp4',
        side: 'center',
        title: 'Здесь мы сами свои)😄'
      },
      {
        type: 'video',
        content: 'assets/videos/video_5.mp4',
        side: 'left',
        title: 'Ты с Рафом)😂'
      },
      {
        type: 'video',
        content: 'assets/videos/video_6.mp4',
        side: 'right',
        title: 'Здесь ты так же с Рафом и очень милая😆'
      }
    ];
  }

  // ===== ИНИЦИАЛИЗАЦИЯ СЕКРЕТНЫХ КНОПОК =====
  initSecretButtons() {
    const emojis = ['💜', '❤️', '💕', '💗', '💖', '✨', '🌸', '🌺', '💝', '🌟'];
    const positions = [
      { top: '15%', left: '10%' },
      { top: '25%', left: '75%' },
      { top: '40%', left: '5%' },
      { top: '50%', left: '85%' },
      { top: '65%', left: '15%' },
      { top: '75%', left: '70%' },
      { top: '85%', left: '8%' },
      { top: '20%', left: '50%' },
      { top: '45%', left: '55%' },
      { top: '60%', left: '30%' },
      { top: '80%', left: '45%' },
      { top: '30%', left: '30%' },
      { top: '55%', left: '65%' },
      { top: '70%', left: '25%' },
      { top: '90%', left: '60%' }
    ];

    this.secretButtons = positions.map((pos, index) => ({
      id: index,
      top: pos.top,
      left: pos.left,
      emoji: emojis[index % emojis.length],
      message: this.compliments[index % this.compliments.length],
      isVisible: false,
      isClicked: false,
      delay: 0.5 + (index * 0.3)
    }));
  }

  // ===== ПОКАЗ КОМПЛИМЕНТА =====
  showCompliment(button: SecretButton) {
    if (button.isClicked) return;
    
    button.isClicked = true;
    this.activeCompliment = button.message;
    this.showComplimentPopup = true;

    const element = document.querySelector(`[data-button-id="${button.id}"]`);
    if (element) {
      element.classList.add('popped');
      setTimeout(() => {
        element.classList.remove('popped');
      }, 500);
    }

    if (this.complimentTimeout) {
      clearTimeout(this.complimentTimeout);
    }
    this.complimentTimeout = setTimeout(() => {
      this.showComplimentPopup = false;
      this.complimentTimeout = null;
    }, 4000);
  }

  // ===== СКРЫТЬ КОМПЛИМЕНТ =====
  hideCompliment() {
    this.showComplimentPopup = false;
    if (this.complimentTimeout) {
      clearTimeout(this.complimentTimeout);
      this.complimentTimeout = null;
    }
  }

  // ===== ДЛЯ СЧЁТЧИКА "Я ТЕБЯ ЛЮБЛЮ" =====
  addLove() {
    this.loveCount++;
    this.loveAnimation = true;
    localStorage.setItem('loveCount', this.loveCount.toString());
    
    setTimeout(() => {
      this.loveAnimation = false;
    }, 500);
  }

  toggleLeftText() {
    this.isLeftTextExpanded = !this.isLeftTextExpanded;
  }

  toggleRightText() {
    this.isRightTextExpanded = !this.isRightTextExpanded;
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 100;
    this.checkVisibility();
    this.checkSecretButtonsVisibility();
  }

  checkVisibility() {
    const cards = document.querySelectorAll('.memory-card');
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        card.classList.add('visible');
      }
    });
  }

  checkSecretButtonsVisibility() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    this.secretButtons.forEach(button => {
      const scrollPercent = scrollY / (documentHeight - windowHeight);
      const showThreshold = 0.1 + (button.id * 0.03);
      
      if (scrollPercent > showThreshold && !button.isVisible) {
        button.isVisible = true;
      }
    });
  }

  logout() {
    this.authService.logout();
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}