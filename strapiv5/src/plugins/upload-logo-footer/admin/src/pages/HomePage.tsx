import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Flex,
  Typography,
  Button,
  Grid,
  Loader,
  Divider,
  Card,
  CardBody,
} from '@strapi/design-system';
import { Upload } from '@strapi/icons';
import { Page, useFetchClient } from '@strapi/strapi/admin';
import styled from 'styled-components';
import { PLUGIN_ID } from '../pluginId';

const ImagePreview = styled.img`
  max-width: 100%;
  max-height: 200px;
  border-radius: 8px;
  object-fit: contain;
  border: 1px solid #eaeaef;
  background: #f6f6f9;
  padding: 8px;
`;

const HiddenInput = styled.input`
  display: none;
`;

type UploadType = 'logoWeb' | 'logoFooter' | 'faviconWeb';

interface MessageState {
  type: '' | 'success' | 'error';
  text: string;
}

const HomePage = () => {
  const { get, post } = useFetchClient();

  const [logoWebUrl, setLogoWebUrl] = useState<string | null>(null);
  const [logoFooterUrl, setLogoFooterUrl] = useState<string | null>(null);
  const [faviconWebUrl, setFaviconWebUrl] = useState<string | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState<Record<UploadType, boolean>>({
    logoWeb: false,
    logoFooter: false,
    faviconWeb: false,
  });
  const [messages, setMessages] = useState<Record<UploadType, MessageState>>({
    logoWeb: { type: '', text: '' },
    logoFooter: { type: '', text: '' },
    faviconWeb: { type: '', text: '' },
  });

  const fetchLogos = useCallback(async () => {
    try {
      const [webRes, footerRes, faviconRes] = await Promise.allSettled([
        get(`/${PLUGIN_ID}/logo-web`),
        get(`/${PLUGIN_ID}/logo-footer`),
        get(`/${PLUGIN_ID}/favicon-web`),
      ]);

      if (webRes.status === 'fulfilled' && webRes.value?.data?.url) {
        setLogoWebUrl(webRes.value.data.url);
      }
      if (footerRes.status === 'fulfilled' && footerRes.value?.data?.url) {
        setLogoFooterUrl(footerRes.value.data.url);
      }
      if (faviconRes.status === 'fulfilled' && faviconRes.value?.data?.url) {
        setFaviconWebUrl(faviconRes.value.data.url);
      }
    } catch (error) {
      console.error('Error fetching logos:', error);
    } finally {
      setInitialLoading(false);
    }
  }, [get]);

  useEffect(() => {
    fetchLogos();
  }, [fetchLogos]);

  const handleUpload = async (type: UploadType, file: File) => {
    if (!file) return;

    setLoading((prev) => ({ ...prev, [type]: true }));
    setMessages((prev) => ({ ...prev, [type]: { type: '', text: '' } }));

    try {
      const formData = new FormData();

      if (type === 'faviconWeb') {
        formData.append('favicon', file);
      } else {
        formData.append('logo', file);
      }

      const endpointMap: Record<UploadType, string> = {
        logoWeb: `/${PLUGIN_ID}/upload-logo-web`,
        logoFooter: `/${PLUGIN_ID}/upload-logo-footer`,
        faviconWeb: `/${PLUGIN_ID}/upload-favicon-web`,
      };

      const { data } = await post(endpointMap[type], formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (data.success) {
        setMessages((prev) => ({
          ...prev,
          [type]: {
            type: 'success',
            text: data.message || 'Tải lên thành công!',
          },
        }));

        if (type === 'logoWeb') setLogoWebUrl(data.url);
        else if (type === 'logoFooter') setLogoFooterUrl(data.url);
        else setFaviconWebUrl(data.url);

        setTimeout(
          () => setMessages((prev) => ({ ...prev, [type]: { type: '', text: '' } })),
          3000
        );
      } else {
        setMessages((prev) => ({
          ...prev,
          [type]: { type: 'error', text: data.message || 'Tải lên thất bại!' },
        }));
      }
    } catch (error: any) {
      setMessages((prev) => ({
        ...prev,
        [type]: { type: 'error', text: `Lỗi: ${error.message}` },
      }));
    } finally {
      setLoading((prev) => ({ ...prev, [type]: false }));
    }
  };

  const LogoCard = ({
    title,
    type,
    imageUrl,
    description,
  }: {
    title: string;
    type: UploadType;
    imageUrl: string | null;
    description: string;
  }) => {
    const inputId = `file-input-${type}`;

    return (
      <Card>
        <CardBody>
          <Flex direction="column" alignItems="stretch" gap={4}>
            {/* Card Title */}
            <Box>
              <Typography variant="delta" fontWeight="bold" textColor="neutral800">
                {title}
              </Typography>
            </Box>

            <Divider />

            {/* Description */}
            <Box padding={3} background="neutral100" hasRadius>
              <Typography variant="pi" textColor="neutral600">
                {description}
              </Typography>
            </Box>

            {/* Image Preview */}
            <Flex direction="column" alignItems="stretch" gap={2}>
              <Typography variant="pi" fontWeight="bold" textColor="neutral700">
                Ảnh hiện tại:
              </Typography>
              {imageUrl ? (
                <Box>
                  <ImagePreview src={imageUrl} alt={title} />
                </Box>
              ) : (
                <Box padding={4} background="neutral150" hasRadius>
                  <Flex justifyContent="center" alignItems="center">
                    <Typography variant="pi" textColor="neutral500">
                      Chưa có ảnh nào được tải lên
                    </Typography>
                  </Flex>
                </Box>
              )}
            </Flex>

            {/* Upload Button */}
            <Flex direction="column" alignItems="stretch" gap={2}>
              <Typography variant="pi" fontWeight="bold" textColor="neutral700">
                Tải ảnh mới:
              </Typography>
              <HiddenInput
                type="file"
                id={inputId}
                accept="image/*"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleUpload(type, file);
                  }
                  e.target.value = '';
                }}
                disabled={loading[type]}
              />
              <Box>
                <Button
                  variant="secondary"
                  startIcon={<Upload />}
                  onClick={() => document.getElementById(inputId)?.click()}
                  disabled={loading[type]}
                  loading={loading[type]}
                >
                  {loading[type] ? 'Đang tải...' : 'Chọn file'}
                </Button>
              </Box>
            </Flex>

            {/* Status Message */}
            {messages[type].type && (
              <Box
                padding={3}
                background={messages[type].type === 'success' ? 'success100' : 'danger100'}
                hasRadius
              >
                <Typography
                  variant="pi"
                  textColor={messages[type].type === 'success' ? 'success700' : 'danger700'}
                >
                  {messages[type].text}
                </Typography>
              </Box>
            )}
          </Flex>
        </CardBody>
      </Card>
    );
  };

  if (initialLoading) {
    return <Page.Loading />;
  }

  return (
    <Page.Main>
      <Box padding={8} background="neutral100" style={{ minHeight: '100vh' }}>
        {/* Page Header */}
        <Box paddingBottom={6}>
          <Flex direction="column" alignItems="flex-start" gap={2}>
            <Typography variant="alpha" fontWeight="bold" textColor="neutral800">
              Logo Manager
            </Typography>
            <Typography variant="epsilon" textColor="neutral600">
              Quản lý logo và favicon cho website
            </Typography>
          </Flex>
        </Box>

        {/* Cards Grid */}
        <Grid.Root gap={6}>
          <Grid.Item col={4} s={12} direction="column" alignItems="stretch">
            <LogoCard
              title="Logo Page"
              type="logoWeb"
              imageUrl={logoWebUrl}
              description="Logo chính của website, được hiển thị ở header và các vị trí nổi bật."
            />
          </Grid.Item>
          <Grid.Item col={4} s={12} direction="column" alignItems="stretch">
            <LogoCard
              title="Logo Footer"
              type="logoFooter"
              imageUrl={logoFooterUrl}
              description="Logo được hiển thị ở footer/phần chân trang của website."
            />
          </Grid.Item>
          <Grid.Item col={4} s={12} direction="column" alignItems="stretch">
            <LogoCard
              title="Favicon Web"
              type="faviconWeb"
              imageUrl={faviconWebUrl}
              description="Icon nhỏ được hiển thị ở tab của trình duyệt (thường là 16x16 hoặc 32x32 px)."
            />
          </Grid.Item>
        </Grid.Root>
      </Box>
    </Page.Main>
  );
};

export { HomePage };
