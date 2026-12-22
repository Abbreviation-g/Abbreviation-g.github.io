---
id: "csdn-157261081"
title: "java发送http请求出现SSL证书错误的解决方法"
date: "2026-01-22"
createdAt: "2026-01-22"
category: "java"
tags: ["java","http","ssl"]
excerpt: "解决方法，自定义一个HostnameVerifier。然后修改SSLSocketFactory。然后修改SSLSocketFactory。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/157261081"
---

# java发送http请求出现SSL证书错误的解决方法
## 解决思路一: 禁用ssl校验

### I/O error on GET request for,PKIX path building failed,unable to find valid certification path

```
解决方法：禁用ssl证书
```

```java
private static final TrustManager[] UNQUESTIONING_TRUST_MANAGER = new TrustManager[]{new X509TrustManager() {
    @Override
    public java.security.cert.X509Certificate[] getAcceptedIssuers() {
        return null;
    }

    @Override
    public void checkClientTrusted(X509Certificate[] certs, String authType) {
    }

    @Override
    public void checkServerTrusted(X509Certificate[] certs, String authType) {
    }
}};
```

然后修改SSLSocketFactory

```java
final SSLContext sc = SSLContext.getInstance("SSL");
sc.init(null, UNQUESTIONING_TRUST_MANAGER, null);
HttpsURLConnection.setDefaultSSLSocketFactory(sc.getSocketFactory());
```

### No subject alternative names present

解决方法，自定义一个HostnameVerifier

```java
public static class NullHostNameVerifier implements HostnameVerifier {
    @Override
    public boolean verify(String arg0, SSLSession arg1) {
        // TODO Auto-generated method stub
        return true;
    }
}
```

然后修改SSLSocketFactory

```java
HttpsURLConnection.setDefaultHostnameVerifier(new NullHostNameVerifier());
```

### 完整代码

```java
public class SSLValidation {
    /**
     * 忽略No subject alternative names present
     */
    public static class NullHostNameVerifier implements HostnameVerifier {
        @Override
        public boolean verify(String arg0, SSLSession arg1) {
            return true;
        }
    }

    private static final TrustManager[] UNQUESTIONING_TRUST_MANAGER = new TrustManager[]{new X509TrustManager() {
        @Override
        public java.security.cert.X509Certificate[] getAcceptedIssuers() {
            return null;
        }

        @Override
        public void checkClientTrusted(X509Certificate[] certs, String authType) {
        }

        @Override
        public void checkServerTrusted(X509Certificate[] certs, String authType) {
        }
    }};

    public static void turnOffSslChecking() throws NoSuchAlgorithmException, KeyManagementException {
        // Install the all-trusting trust manager
        final SSLContext sc = SSLContext.getInstance("SSL");
        sc.init(null, UNQUESTIONING_TRUST_MANAGER, null);
        HttpsURLConnection.setDefaultSSLSocketFactory(sc.getSocketFactory());
        HttpsURLConnection.setDefaultHostnameVerifier(new NullHostNameVerifier());
    }

    public static void turnOnSslChecking() throws KeyManagementException, NoSuchAlgorithmException {
        // Return it to the initial state (discovered by reflection, now hardcoded)
        SSLContext.getInstance("SSL").init(null, null, null);
    }

    private SSLValidation() {
        throw new UnsupportedOperationException("Do not instantiate libraries.");
    }
}
```

## 解决思路二: 导入自定义证书

### 1. 生成密钥, 导入证书

```bash
keytool -keyalg rsa -genkeypair -keysize 1024 -validity 365000 -alias "privateKeys" -keystore "privateKeys.keystore" -storepass "mypass2025" -keypass "mypass2025" -dname "CN=my.com, OU=my.com, O=my, L=GZ, ST=HP, C=CN"

keytool -exportcert -alias "privateKeys" -keystore "privateKeys.keystore" -storepass "mypass2025" -file "certfile.cer"

keytool -import -alias "publicKeys" -file "certfile.cer" -keystore "publicKeys.keystore" -storepass "mypass2025"
```

### 2. 创建RestTemplate

```java
public static RestTemplate createIgnoreSSLRestTemplate() {
    RestTemplate restTemplate = null;
    try {
        TrustStrategy acceptingTrustStrategy = (chain, authType) -> true;
        SSLContext sslContext = SSLContexts.custom().loadTrustMaterial(null, acceptingTrustStrategy).build();
        SSLConnectionSocketFactory sslsf = new SSLConnectionSocketFactory(sslContext, NoopHostnameVerifier.INSTANCE);
        HttpClientBuilder clientBuilder = HttpClients.custom();
        CloseableHttpClient httpClient = clientBuilder.setConnectionManager(PoolingHttpClientConnectionManagerBuilder
                .create().setSSLSocketFactory(sslsf).build()).build();
        HttpComponentsClientHttpRequestFactory httpRequestFactory = new HttpComponentsClientHttpRequestFactory();
        httpRequestFactory.setConnectionRequestTimeout(30000);
        httpRequestFactory.setConnectTimeout(30000);
        httpRequestFactory.setHttpClient(httpClient);
        restTemplate = new RestTemplate(httpRequestFactory);
    } catch (Exception e) {
        e.printStackTrace();
    }
    return restTemplate;
}
```
