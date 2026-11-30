import json

# Update messages/vi.json
with open('messages/vi.json', 'r', encoding='utf-8') as f:
    vi = json.load(f)

vi['about']['faculty']['title'] = "Đội ngũ Giảng viên & Cố vấn Học thuật"
vi['about']['faculty']['subtitle'] = "Mô hình kết hợp 50% Giáo viên Quốc tế và 50% Giáo viên Song ngữ chuyên môn cao"

vi['about']['visionText'] = (
    "EPath hướng đến trở thành một giải pháp giáo dục toàn diện, nơi học sinh và phụ huynh được tiếp cận với định hướng giáo dục Phổ thông quốc tế một cách hiệu quả, rõ ràng và bền vững về chi phí.\n\n"
    "EPath không chỉ cung cấp chương trình học, mà xây dựng một hành trình giáo dục xuyên suốt, kết nối giữa nhà trường, gia đình và các nguồn lực giáo dục trong và ngoài nước."
)
vi['about']['visionHighlight'] = (
    "Định hướng của EPath là: Đưa giáo dục quốc tế chất lượng cao trở nên dễ tiếp cận hơn với nhiều gia đình Việt Nam. Thông qua việc kết hợp công nghệ, đội ngũ giáo dục và mô hình học tập linh hoạt, EPath không ngừng mở rộng cơ hội học tập cùng các đối tác uy tín, giúp học sinh phát triển năng lực toàn diện, sẵn sàng hội nhập và theo đuổi hành trình học tập suốt đời trong môi trường toàn cầu."
)

vi['about']['missionText'] = "Xây dựng một môi trường giáo dục kết nối giữa nhà trường – gia đình – chuyên gia, nơi học sinh được tiếp cận chương trình học chuẩn quốc tế, đồng thời tham gia các hoạt động học thuật, trải nghiệm và định hướng kỹ năng."
vi['about']['missionP2'] = "EPath cam kết đồng hành cùng phụ huynh trong việc phát triển toàn diện cho học sinh, không chỉ trong học tập mà còn trong năng lực tự học, tư duy và kỹ năng sống."

with open('messages/vi.json', 'w', encoding='utf-8') as f:
    json.dump(vi, f, ensure_ascii=False, indent=2)
print("Updated messages/vi.json successfully!")

# Update messages/en.json
with open('messages/en.json', 'r', encoding='utf-8') as f:
    en = json.load(f)

en['about']['faculty']['title'] = "Faculty & Academic Advisors"
en['about']['faculty']['subtitle'] = "A Blended Model: 50% International Teachers & 50% Bilingual Educators"

en['about']['visionText'] = (
    "EPath aspires to become a comprehensive educational solution through which students and parents can access international K–12 education in a manner that is effective, transparent, and financially sustainable.\n\n"
    "EPath does not simply provide a curriculum; it builds a continuous educational journey that connects schools, families, and educational resources both in Vietnam and abroad."
)
en['about']['visionHighlight'] = (
    "Our guiding commitment is to make high-quality international education accessible to more Vietnamese families. By integrating technology, dedicated educators, and flexible learning models, and by continually expanding opportunities with reputable partners, EPath empowers students to develop holistically, to engage confidently with the wider world, and to pursue lifelong learning in a global environment.\n\n\"Education is the most powerful weapon which you can use to change the world.\" – Nelson Mandela"
)

en['about']['missionText'] = "To build an educational environment that connects schools, families, and specialists, in which students gain access to an internationally benchmarked curriculum while engaging in academic activities, experiential learning, and skills development."
en['about']['missionP2'] = "EPath is committed to partnering with parents in the holistic development of every student, not only in academic achievement but also in self-directed learning, thinking skills, and essential life skills."

with open('messages/en.json', 'w', encoding='utf-8') as f:
    json.dump(en, f, ensure_ascii=False, indent=2)
print("Updated messages/en.json successfully!")
