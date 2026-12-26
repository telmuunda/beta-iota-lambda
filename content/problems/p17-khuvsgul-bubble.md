---
topic: thermo
difficulty: 1
answer: 5.888
tolerance: 0.01
notes: kinetic-theory-of-gases
---

<!-- en -->
# A bubble in Lake Khövsgöl

A gas bubble leaves the bottom of Lake Khövsgöl at a depth of $40\ \text{m}$, where the water is at
$4.0\ °\text{C}$, and rises slowly to the surface, where the water is at $12\ °\text{C}$. The lake lies high in
the mountains, so the air pressure above it is only $83\ \text{kPa}$. Take
$\rho = 1000\ \text{kg/m}^3$ and $g = 9.8\ \text{m/s}^2$. No gas dissolves or escapes.

By what factor does the **volume** of the bubble grow?

<!-- hint -->
The amount of gas does not change, so $pV/T$ is the same at the bottom and at the top. Temperatures must be in
kelvin.

<!-- solution -->
The pressure at the bottom is that of the air plus that of the water:

$$
p_1 = p_0 + \rho g h = 83\ \text{kPa} + 1000\times9.8\times40\ \text{Pa} = 475\ \text{kPa}.
$$

The bubble rises slowly, so its gas is always at the temperature of the water around it. From
$p_1V_1/T_1 = p_0V_2/T_2$,

$$
\frac{V_2}{V_1} = \frac{p_1}{p_0}\cdot\frac{T_2}{T_1} = \frac{475}{83}\times\frac{285}{277} = 5.72\times1.029 \approx 5.89 .
$$

Almost all of the growth comes from the pressure; the warming adds only $3\%$. The diameter grows by just
$\sqrt[3]{5.89} \approx 1.8$ times. We neglected surface tension, which matters only for bubbles much smaller
than a millimetre.

<!-- mn -->
# Хөвсгөл нуурын бөмбөлөг

Хийн бөмбөлөг Хөвсгөл нуурын $40\ \text{м}$ гүн дэх ёроолоос салж, гадарга руу удаан хөөрнө. Ёроолд ус
$4.0\ °\text{C}$, гадарга дээр $12\ °\text{C}$ байна. Нуур өндөр уулын дунд оршдог тул дээрх агаарын даралт ердөө
$83\ \text{кПа}$. $\rho = 1000\ \text{кг/м}^3$, $g = 9.8\ \text{м/с}^2$ гэж ав. Хий уусахгүй, алдагдахгүй.

Бөмбөлгийн **эзлэхүүн** хэд дахин өсөх вэ?

<!-- hint -->
Хийн хэмжээ өөрчлөгдөхгүй тул $pV/T$ ёроолд ч, гадарга дээр ч ижил. Температурыг заавал кельвинээр ав.

<!-- solution -->
Ёроол дахь даралт нь агаарын ба усны даралтын нийлбэр:

$$
p_1 = p_0 + \rho g h = 83\ \text{кПа} + 1000\times9.8\times40\ \text{Па} = 475\ \text{кПа}.
$$

Бөмбөлөг удаан хөөрөх тул доторх хий нь үргэлж орчныхоо устай ижил температуртай.
$p_1V_1/T_1 = p_0V_2/T_2$-оос

$$
\frac{V_2}{V_1} = \frac{p_1}{p_0}\cdot\frac{T_2}{T_1} = \frac{475}{83}\times\frac{285}{277} = 5.72\times1.029 \approx 5.89 .
$$

Өсөлтийн бараг бүхэл нь даралтаас үүдэлтэй; дулаарал ердөө $3\%$ нэмнэ. Диаметр нь дөнгөж
$\sqrt[3]{5.89} \approx 1.8$ дахин томорно. Гадаргуугийн таталцлыг үл тоосон; тэр нь миллиметрээс хамаагүй жижиг
бөмбөлөгт л чухал.
