---
topic: optics
difficulty: 1
answer: 58.9
unit: µm
tolerance: 0.01
sim: interference
notes: interference-and-diffraction
source: classic
---

<!-- en -->
# The width of a hair

Two flat glass plates, $L = 10\ \text{cm}$ long, touch along one edge. At the opposite edge a hair is placed between them,
so there is a thin wedge of air. The plates are lit from above with yellow sodium light, $\lambda = 589\ \text{nm}$, and
seen from above they are crossed by dark stripes $0.50\ \text{mm}$ apart.

How thick is the hair? Give the answer in micrometres.

<!-- hint -->
From one dark stripe to the next, the path of the light changes by one wavelength. By how much does the *thickness* of the
air change?

<!-- solution -->
The two interfering waves are reflected from the top and from the bottom of the air layer. Where the layer has thickness $t$,
one of them travels an extra $2t$. From one dark stripe to the next this changes by $\lambda$, so the thickness changes by
$\lambda/2$.

The wedge has the constant slope $d/L$, where $d$ is the thickness of the hair. Over one stripe spacing $\Delta x$:

$$
\frac dL = \frac{\lambda/2}{\Delta x}
\quad\Rightarrow\quad
d = \frac{\lambda L}{2\Delta x} = \frac{589\times10^{-9}\times0.10}{2\times0.50\times10^{-3}} = 5.89\times10^{-5}\ \text{m} \approx 59\ \mu\text{m}.
$$

One of the reflections is from a denser medium and flips the phase by $\pi$. This moves all the stripes together but does not
change their **spacing**, so it does not enter the answer. It does decide one thing: the edge where the plates touch is dark.

> A length of $59\ \mu\text{m}$ was measured with an ordinary ruler, because the wavelength of light did the fine work.

<!-- mn -->
# Үсний зузаан

$L = 10\ \text{см}$ урттай хоёр хавтгай шилэн ялтас нэг ирмэгээрээ шүргэлцэнэ. Эсрэг талын ирмэгт хооронд нь үс хавчуулсан тул
нимгэн шаантаг хэлбэрийн агаарын үе үүсжээ. Ялтсуудыг дээрээс нь натрийн шар гэрлээр ($\lambda = 589\ \text{нм}$)
гэрэлтүүлж, дээрээс нь харахад хоорондоо $0.50\ \text{мм}$ зайтай харанхуй зурвасууд харагдана.

Үс ямар зузаантай вэ? Хариуг микрометрээр өг.

<!-- hint -->
Нэг харанхуй зурвасаас дараагийнх руу шилжихэд гэрлийн зам нэг долгионы уртаар өөрчлөгдөнө. Агаарын үеийн *зузаан* хэдээр
өөрчлөгдөх вэ?

<!-- solution -->
Интерференцлэх хоёр долгион агаарын үеийн дээд ба доод гадаргуугаас ойно. Үеийн зузаан $t$ байх газарт нэг нь $2t$ илүү зам
туулна. Нэг харанхуй зурвасаас дараагийнх хүртэл энэ нь $\lambda$-аар өөрчлөгдөх тул зузаан нь $\lambda/2$-аар өөрчлөгдөнө.

Шаантгийн налуу тогтмол $d/L$, энд $d$ нь үсний зузаан. Хөрш зурвасуудын $\Delta x$ зайд:

$$
\frac dL = \frac{\lambda/2}{\Delta x}
\quad\Rightarrow\quad
d = \frac{\lambda L}{2\Delta x} = \frac{589\times10^{-9}\times0.10}{2\times0.50\times10^{-3}} = 5.89\times10^{-5}\ \text{м} \approx 59\ \mu\text{м}.
$$

Ойлтын нэг нь оптик нягт ихтэй орчноос болох тул фазыг $\pi$-ээр эргүүлнэ. Энэ нь бүх зурвасыг хамт шилжүүлэх боловч
хоорондын **зайг** нь өөрчлөхгүй тул хариунд нөлөөлөхгүй. Харин нэг зүйлийг тодорхойлно: ялтсууд шүргэлцэх ирмэг харанхуй
байна.

> $59\ \mu\text{м}$ уртыг энгийн шугамаар хэмжчихлээ, учир нь нарийн ажлыг гэрлийн долгионы урт хийсэн.
