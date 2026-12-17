# ლიზარდობა

ლიზარდობა პოსტების გასაზიარებელი პატარა სივრცეა. მთავარ გვერდზე შეგიძლია პოსტები დაათვალიერო, საკუთარი პოსტი დაამატო, შეცვალო ან წაშალო. ასევე შეგიძლია პოსტზე რეაქცია დატოვო, შეინახო და კომენტარი დაწერო.

## ბმულები

- GitHub: [FinaluriProeqti](https://github.com/mukhulishviliotari-ops/FinaluriProeqti)
- Netlify: [finaluriproeqti.netlify.app](https://finaluriproeqti.netlify.app)

Netlify-ის მისამართი უკვე არსებობს, თუმცა ამჟამად იქ ძველი, ამ პროექტთან შეუსაბამო გვერდი ჩანს. ამ რეპოზიტორიის `stilebi` branch Netlify-ის არსებულ site-ს უნდა დაუკავშირდეს და production branch-ად `stilebi` უნდა აირჩეს. ამის შემდეგ ამ branch-ზე GitHub-ში ყოველი push ახალ deploy-ს ავტომატურად დაიწყებს და live ვერსიას განაახლებს.

## გვერდები

- `/` — პოსტების ნაკადი და პოსტების მართვა.
- `/about` — პროექტისა და ავტორის შესახებ.
- `/register` — რეგისტრაცია და შესვლა.
- `/users/[username]` — მომხმარებლის პირადი გვერდი.

## ლოკალურად გაშვება

საჭიროა Node.js და npm.

```bash
npm install
npm run dev
```

გახსენი [http://localhost:3000](http://localhost:3000). Production build-ის შესამოწმებლად გაუშვი `npm run build`, ხოლო კოდის lint-ისთვის — `npm run lint`.

## როგორ მუშაობს

პირველი პოსტი სერვერზე იტვირთება JSONPlaceholder API-დან. დამატებითი პოსტები ბრაუზერში იტვირთება გვერდის ქვემოთ ჩასქროლვისას. თუ API მიუწვდომელია, გვერდი სათადარიგო პოსტს აჩვენებს.

პოსტების ცვლილებები, მოწონებები, შენახული პოსტები და კომენტარები `localStorage`-ში ინახება. ამიტომ მონაცემები გვერდის განახლების შემდეგაც ხელმისაწვდომია იმავე ბრაუზერში, მაგრამ სხვა მოწყობილობაზე არ სინქრონდება. JSONPlaceholder დემო API-ია და მასზე გაგზავნილი ცვლილებები მუდმივად არ ინახება.

რეგისტრაციის დემოში პაროლის hash bcrypt-ით იქმნება და მოწმდება სერვერულ route handler-ში. მომხმარებლის მონაცემები და hash ამ ბრაუზერის `localStorage`-ში ინახება. ეს სასწავლო მაგალითია და არა production ავტორიზაცია; რეალური აპისთვის საჭიროა სერვერული მონაცემთა ბაზა და დაცული სესია.

## Netlify deploy

პროექტში `netlify.toml` უკვე განსაზღვრავს `npm run build` ბრძანებას. Netlify Next.js-ის App Router-ს ავტომატურად ამუშავებს.

არსებული site-ის ავტომატური განახლებისთვის Netlify Dashboard-ში:

1. გახსენი `finaluriproeqti` site-ის **Project configuration → Build & deploy → Continuous deployment**.
2. დაუკავშირე GitHub-ის `mukhulishviliotari-ops/FinaluriProeqti` რეპოზიტორია.
3. Production branch-ად აირჩიე `stilebi`.
4. შეინახე პარამეტრები და გაუშვი პირველი deploy.

ამის შემდეგ `stilebi` branch-ზე push-ები Netlify-ზე ავტომატურად გამოქვეყნდება.
