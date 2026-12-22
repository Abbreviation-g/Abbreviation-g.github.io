---
id: "csdn-83989947"
title: "SpringBoot工程Junit测试类案例"
date: "2018-11-12"
createdAt: "2018-11-12"
category: "SpringBoot"
tags: ["SpringBoot","Junit"]
excerpt: "@SpringBootTest@RunWith(SpringRunner.class)public class MongoDBTest2 { @Autowired MongoTemplate template; // @Test public void save() { List&lt;Student&gt; list = new ArrayList&lt;&gt;(); ..."
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/83989947"
---

# SpringBoot工程Junit测试类案例
```
@SpringBootTest
@RunWith(SpringRunner.class)
public class MongoDBTest2 {
	@Autowired
	MongoTemplate template;
	
//	@Test
	public void save() {
		List<Student> list = new ArrayList<>();
		for (int i = 0; i < 6; i++) {
			list.add(new Student("name"+i));
		}
		template.insert(list, Student.class);
	}
	
	@Test
	public void modifyById() {
		Criteria criteria = Criteria.where("_id").is(31);
		Query query = new Query(criteria);
		
		Update update = Update.update("name", "11111");
//		Student student = template.findOne(query, Student.class);
		Student student = template.findAndModify(query, update,FindAndModifyOptions.options().returnNew(true), Student.class);
		
		System.out.println("MongoAutoIncrementTest.modifyById()"+student);
	}
	
}
```

只要加入@SpringBootTest @RunWith(SpringRunner.class) 注解就能自动获取所有bean
