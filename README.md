# AWS WAF + ALB 検証

ALB に WAF をアタッチすると、ALB への全リクエストが WAF を通ることを検証する。

## 構成

```
WAF (IP セット) → ALB → Lambda
```

## 検証ポイント

- WAF の IP セットで許可した IP からのみアクセス可能
- 許可されていない IP からは 403 Forbidden

## デプロイ

```bash
cd cdk
npm install
npx cdk deploy --parameters AllowedIp=YOUR_IP/32
```

例: `npx cdk deploy --parameters AllowedIp=203.0.113.0/32`

## 参考

- [How AWS WAF works](https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works.html)

> The associated resources forward incoming requests to AWS WAF for inspection by the web ACL.
