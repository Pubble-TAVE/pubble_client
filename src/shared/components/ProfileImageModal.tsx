import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import { formatFileSize } from '@/features/chat/utils/file';
import ProjectMark from '@/features/home/components/ProjectMark';
import Avatar from '@/shared/components/Avatar';
import Button from '@/shared/components/Button';
import Modal from '@/shared/components/Modal';
import { cn } from '@/shared/utils/cn';
import { profileColors, type ProfileColor } from '@/shared/utils/profileColors';
import {
  MAX_PROFILE_IMAGE_SIZE,
  MAX_PROFILE_IMAGE_SIZE_MB,
  PROFILE_IMAGE_TYPES,
} from '@/shared/utils/profileImage';

const descriptions = {
  user: '내 프로필에 보일 이미지를 선택해 주세요.',
  meeting: '팀 회의 목록과 채팅에 보일 이미지를 선택해 주세요.',
};

const colorOptions: { color: ProfileColor; label: string }[] = [
  { color: 'main', label: '민트' },
  { color: 'blue', label: '파랑' },
  { color: 'pink', label: '분홍' },
  { color: 'yellow', label: '노랑' },
  { color: 'green', label: '초록' },
  { color: 'orange', label: '주황' },
  { color: 'purple', label: '보라' },
];

interface SelectedImage {
  file: File;
  previewUrl: string;
}

type ProfileTarget = { target: 'user'; name: string } | { target: 'meeting'; name?: string };

type ProfileImageFormProps = ProfileTarget & {
  titleId: string;
  initialColor: ProfileColor;
  initialImageUrl?: string;
  onClose: () => void;
  onSave: (value: { color: ProfileColor; file?: File }) => void;
};

type ProfileImageModalProps = Omit<ProfileImageFormProps, 'titleId' | 'target' | 'name'> &
  ProfileTarget & { open: boolean };

function getFileError(file: File) {
  if (!PROFILE_IMAGE_TYPES.includes(file.type)) return 'JPG, PNG 이미지만 올릴 수 있어요.';
  if (file.size > MAX_PROFILE_IMAGE_SIZE) {
    return `${MAX_PROFILE_IMAGE_SIZE_MB}MB 이하의 이미지만 올릴 수 있어요.`;
  }
  return '';
}

function ProfileImageForm({
  target,
  name = '',
  titleId,
  initialColor,
  initialImageUrl,
  onClose,
  onSave,
}: ProfileImageFormProps) {
  const colorGroupName = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewButtonRef = useRef<HTMLButtonElement>(null);
  const [color, setColor] = useState(initialColor);
  const [selectedImage, setSelectedImage] = useState<SelectedImage>();
  const [isInitialImageRemoved, setIsInitialImageRemoved] = useState(false);
  const [error, setError] = useState('');

  const currentImageUrl = isInitialImageRemoved ? undefined : initialImageUrl;
  const imageUrl = selectedImage?.previewUrl ?? currentImageUrl;
  const isChanged = Boolean(selectedImage) || isInitialImageRemoved || color !== initialColor;

  useEffect(() => {
    if (!selectedImage) return;
    return () => URL.revokeObjectURL(selectedImage.previewUrl);
  }, [selectedImage]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const fileError = getFileError(file);
    setError(fileError);
    if (!fileError) setSelectedImage({ file, previewUrl: URL.createObjectURL(file) });
  };

  const handleReset = () => {
    setSelectedImage(undefined);
    setIsInitialImageRemoved(Boolean(initialImageUrl));
    setError('');
    previewButtonRef.current?.focus();
  };

  return (
    <div className="flex flex-col gap-3">
      <h2 id={titleId} className="text-heading-bold">
        프로필 이미지 변경
      </h2>
      <p className="text-body3-regular text-gray-5">{descriptions[target]}</p>
      <div className="flex flex-col items-center gap-3">
        <button
          ref={previewButtonRef}
          type="button"
          aria-label="프로필 이미지 설정"
          onClick={() => fileInputRef.current?.click()}
          className="relative flex cursor-pointer rounded-full"
        >
          {target === 'user' ? (
            <Avatar nickname={name} imageUrl={imageUrl} color={color} size="lg" />
          ) : (
            <ProjectMark
              imageUrl={imageUrl}
              className={cn('size-24 rounded-full', profileColors[color])}
            />
          )}
          <span className="bg-gray-white border-gray-1 text-caption1-regular absolute -right-1 -bottom-1.5 flex h-6.5 w-10 items-center justify-center rounded-full border">
            설정
          </span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept={PROFILE_IMAGE_TYPES.join(',')}
          onChange={handleFileChange}
          className="hidden"
        />
        {imageUrl && (
          <button
            type="button"
            onClick={handleReset}
            className="text-body3-medium text-secondary-1 cursor-pointer"
          >
            기본 이미지로 되돌리기
          </button>
        )}
      </div>
      {!imageUrl && (
        <fieldset>
          <legend className="text-body3-bold mb-2.5">기본 색상</legend>
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((option) => (
              <label
                key={option.color}
                className={cn(
                  'has-focus-visible:outline-secondary-2 relative flex size-10 cursor-pointer items-center justify-center rounded-full has-focus-visible:outline-2 has-focus-visible:outline-offset-2',
                  option.color === color && 'border-selected border-secondary-1',
                )}
              >
                <input
                  type="radio"
                  name={colorGroupName}
                  value={option.color}
                  checked={option.color === color}
                  onChange={() => setColor(option.color)}
                  aria-label={option.label}
                  className="sr-only"
                />
                <span className={cn('size-7.5 rounded-full', profileColors[option.color])} />
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {selectedImage && (
        <div className="flex flex-col gap-1.5">
          <p className="text-body3-bold">선택한 이미지</p>
          <div className="bg-gray-1 flex h-10.5 items-center gap-2 rounded-xl px-3">
            <span className="text-body3-medium truncate">{selectedImage.file.name}</span>
            <span className="text-caption1-regular text-gray-4 shrink-0">
              {formatFileSize(selectedImage.file.size)}
            </span>
          </div>
        </div>
      )}
      <p
        key={error}
        role={error ? 'alert' : undefined}
        className={cn('text-caption1-regular', error ? 'text-active-wrong' : 'text-gray-4')}
      >
        {error || `JPG, PNG · ${MAX_PROFILE_IMAGE_SIZE_MB}MB 이하 · 정사각형을 권장해요.`}
      </p>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button
          disabled={!isChanged}
          onClick={() => onSave(selectedImage ? { color, file: selectedImage.file } : { color })}
        >
          저장
        </Button>
      </div>
    </div>
  );
}

export default function ProfileImageModal({ open, ...props }: ProfileImageModalProps) {
  const titleId = useId();

  return (
    <Modal open={open} onClose={props.onClose} titleId={titleId} className="w-100">
      <ProfileImageForm titleId={titleId} {...props} />
    </Modal>
  );
}
