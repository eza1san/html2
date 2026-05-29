// capture.js – камера, ползунки, снимки с изменяемым размером и фильтрами
(async function initCamera() {
  const video = document.getElementById('video');
  const widthSlider = document.getElementById('widthSlider');
  const brightnessSlider = document.getElementById('brightnessSlider');
  const opacitySlider = document.getElementById('opacitySlider');
  const contrastSlider = document.getElementById('contrastSlider');
  const saturateSlider = document.getElementById('saturateSlider');
  const takePhotoBtn = document.getElementById('takePhotoBtn');
  const photoImg = document.getElementById('photoImg');
  const photoCanvas = document.getElementById('photoCanvas');
  const ctx = photoCanvas.getContext('2d');

  // Доступ к камере
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
    await video.play();
  } catch (err) {
    console.error('Ошибка доступа к камере:', err);
    alert('Не удалось получить доступ к камере. Разрешите доступ и перезагрузите страницу.');
    return;
  }

  // Применение CSS-фильтров к видео для отображения
  function applyFilters() {
    const brightness = brightnessSlider.value;
    const opacity = opacitySlider.value;
    const contrast = contrastSlider.value;
    const saturate = saturateSlider.value;
    video.style.filter = `brightness(${brightness}) opacity(${opacity}) contrast(${contrast}) saturate(${saturate})`;
  }

  // Изменение отображаемой ширины видео (CSS)
  function applyWidth() {
    const width = widthSlider.value;
    video.style.width = width + 'px';
    video.style.maxWidth = '100%';
  }

  // Инициализация
  applyFilters();
  applyWidth();

  // Слушатели ползунков
  widthSlider.addEventListener('input', applyWidth);
  brightnessSlider.addEventListener('input', applyFilters);
  opacitySlider.addEventListener('input', applyFilters);
  contrastSlider.addEventListener('input', applyFilters);
  saturateSlider.addEventListener('input', applyFilters);

  // Кнопка "Take photo" – создаёт фото с заданной шириной и фильтрами
  takePhotoBtn.addEventListener('click', () => {
    if (!video.videoWidth || !video.videoHeight) {
      alert('Видео ещё не готово, подождите немного');
      return;
    }

    // Целевая ширина фото из ползунка (в пикселях)
    const targetWidth = parseInt(widthSlider.value, 10);
    // Реальная ширина и высота видеопотока
    const srcWidth = video.videoWidth;
    const srcHeight = video.videoHeight;
    // Вычисляем высоту, сохраняя пропорции
    const targetHeight = (srcHeight / srcWidth) * targetWidth;

    // Устанавливаем canvas точно под целевые размеры
    photoCanvas.width = targetWidth;
    photoCanvas.height = targetHeight;

    // Сохраняем состояние контекста
    ctx.save();

    // Применяем фильтры brightness, contrast, saturate к canvas
    const brightness = brightnessSlider.value;
    const contrast = contrastSlider.value;
    const saturate = saturateSlider.value;
    let filterString = '';
    if (brightness !== '1') filterString += `brightness(${brightness}) `;
    if (contrast !== '1') filterString += `contrast(${contrast}) `;
    if (saturate !== '1') filterString += `saturate(${saturate}) `;
    ctx.filter = filterString.trim();

    // Прозрачность (opacity) через globalAlpha
    const opacity = opacitySlider.value;
    ctx.globalAlpha = parseFloat(opacity);

    // Рисуем видео, масштабируя под размеры canvas
    ctx.drawImage(video, 0, 0, targetWidth, targetHeight);

    // Восстанавливаем настройки
    ctx.restore();

    // Показываем результат
    const dataUrl = photoCanvas.toDataURL('image/png');
    photoImg.src = dataUrl;
  });
})();