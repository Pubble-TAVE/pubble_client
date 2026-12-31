import { useId, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import ChevronUpIcon from '@/assets/icons/chevron-up.svg?react';
import keycapSlash from '@/assets/icons/keycap-slash.svg';
import Button from '@/components/common/Button';
import CloseButton from '@/features/chat/components/CloseButton';
import ComposerAttachments from '@/features/chat/components/ComposerAttachments';
import ReplyQuote from '@/features/chat/components/ReplyQuote';
import SlashMenu from '@/features/chat/components/SlashMenu';
import { MEDIA_ACCEPT } from '@/features/chat/constants';
import { useAttachments } from '@/features/chat/hooks/useAttachments';
import type { ChatCommand, MessageDraft, ReplyTarget } from '@/features/chat/types';
import { filterSlashCommands, type SlashCommand } from '@/features/chat/utils/slashCommands';
import { cn } from '@/shared/utils/cn';

interface ChatComposerProps {
  onSend: (draft: MessageDraft) => void;
  onCommand?: (command: ChatCommand) => void;
  replyTo?: ReplyTarget;
  onCancelReply?: () => void;
}

const SLASH_PATTERN = /^\/\S*$/;
const IME_KEY_CODE = 229;

export default function ChatComposer({
  onSend,
  onCommand,
  replyTo,
  onCancelReply,
}: ChatComposerProps) {
  const menuId = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const mediaInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isSlashDismissed, setIsSlashDismissed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const { attachments, add, remove, clear } = useAttachments();

  const media = attachments.filter(({ type }) => type !== 'file');
  const files = attachments.filter(({ type }) => type === 'file');
  const isSlashMode = !isSlashDismissed && SLASH_PATTERN.test(text);
  const isMenuOpen = isSlashMode && isFocused;
  const inputValue = isSlashMode ? text.slice(1) : text;
  const commands = isSlashMode ? filterSlashCommands(inputValue) : [];
  const activeCommand = isMenuOpen ? commands[activeIndex] : undefined;
  const canSend = !isSlashMode && (text.trim() !== '' || attachments.length > 0);
  const isIdle = !isSlashMode && !isFocused && attachments.length === 0;
  const getOptionId = (command: SlashCommand) => `${menuId}-${command.id}`;

  const getPlaceholder = () => {
    if (isSlashMode) return '명령어를 입력하거나 아래에서 골라 주세요';
    if (media.length > 0) return `사진 ${media.length}개 · 함께 보낼 메시지를 입력해 주세요`;
    if (files.length > 0) return '파일과 함께 보낼 메시지를 입력해 주세요';
    return isIdle ? '를 입력하면 Pubble에게만 말하기, 사진, 파일을 바로 넣을 수 있어요' : '';
  };

  const updateText = (next: string) => {
    setText(next);
    setActiveIndex(0);
    if (!next.startsWith('/')) setIsSlashDismissed(false);
  };

  const handleSend = () => {
    if (!canSend) return;
    onSend({
      text: text.trim(),
      attachments: attachments.map(({ type, file }) => ({ type, file })),
      replyTo,
    });
    updateText('');
    clear();
    if (replyTo) onCancelReply?.();
    textareaRef.current?.focus();
  };

  const handleSelectCommand = ({ id }: SlashCommand) => {
    updateText('');
    if (id === 'media') mediaInputRef.current?.click();
    else if (id === 'file') fileInputRef.current?.click();
    else onCommand?.(id);
  };

  const handleKeycapClick = () => {
    if (text === '') updateText('/');
    else if (isSlashMode) updateText('');
    textareaRef.current?.focus();
  };

  const handleFilesChange = (event: ChangeEvent<HTMLInputElement>, source: 'media' | 'file') => {
    add(Array.from(event.target.files ?? []), source);
    event.target.value = '';
    textareaRef.current?.focus();
  };

  const moveActive = (step: 1 | -1) => {
    if (commands.length === 0) return;
    setActiveIndex((index) => (index + step + commands.length) % commands.length);
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        moveActive(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveActive(-1);
        break;
      case 'Enter':
        event.preventDefault();
        if (activeCommand) handleSelectCommand(activeCommand);
        break;
      case 'Escape':
        event.preventDefault();
        if (inputValue === '') updateText('');
        else setIsSlashDismissed(true);
        break;
      case 'Backspace':
        if (inputValue === '') updateText('');
        break;
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.nativeEvent.isComposing || event.keyCode === IME_KEY_CODE) return;

    if (isMenuOpen) {
      handleMenuKeyDown(event);
    } else if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className={cn(
        'relative flex w-full min-w-80 flex-col gap-3 rounded-2xl border py-2.75 pr-2.75 pl-4.75',
        isIdle && text === '' ? 'bg-gray-0 border-transparent' : 'bg-gray-white border-gray-1',
        (isFocused || isSlashMode) && 'border-main-1',
      )}
    >
      {isMenuOpen && (
        <SlashMenu
          id={menuId}
          commands={commands}
          activeIndex={activeIndex}
          getOptionId={getOptionId}
          onActiveChange={setActiveIndex}
          onSelect={handleSelectCommand}
        />
      )}
      {replyTo && (
        <div className="relative">
          <ReplyQuote targetName={replyTo.targetName} content={replyTo.content} className="pr-11" />
          <CloseButton
            aria-label="답장 취소"
            onClick={onCancelReply}
            className="absolute top-2 right-2"
          />
        </div>
      )}
      <ComposerAttachments
        media={media}
        files={files}
        onAddMedia={() => mediaInputRef.current?.click()}
        onRemove={remove}
      />
      <div className="flex items-end gap-3">
        <div
          className={cn(
            'flex min-w-0 flex-1 items-start py-2.5',
            isSlashMode || (isIdle && text === '') ? 'gap-1' : 'gap-2',
          )}
        >
          <button
            type="button"
            aria-label="명령어 메뉴"
            onMouseDown={(event) => event.preventDefault()}
            onClick={handleKeycapClick}
            className="size-6.5 shrink-0 cursor-pointer"
          >
            <img src={keycapSlash} alt="" className="max-w-none" />
          </button>
          <div className="text-body3-regular relative mt-px max-h-30 min-h-6 min-w-0 flex-1 overflow-hidden">
            <div aria-hidden="true" className="invisible wrap-anywhere whitespace-pre-wrap">
              {`${inputValue}\u200b`}
            </div>
            <textarea
              ref={textareaRef}
              rows={1}
              value={inputValue}
              placeholder={getPlaceholder()}
              aria-label="메시지 입력"
              aria-autocomplete="list"
              aria-controls={isMenuOpen && commands.length > 0 ? menuId : undefined}
              aria-activedescendant={activeCommand && getOptionId(activeCommand)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onChange={(event) =>
                updateText(isSlashMode ? `/${event.target.value}` : event.target.value)
              }
              onKeyDown={handleKeyDown}
              className={cn(
                'custom-scrollbar text-gray-black absolute inset-0 size-full resize-none overflow-y-auto wrap-anywhere whitespace-pre-wrap outline-none placeholder:truncate',
                isSlashMode
                  ? 'placeholder:text-gray-3 placeholder:indent-1.5'
                  : 'placeholder:text-gray-4',
              )}
            />
          </div>
        </div>
        <Button
          disabled={!canSend}
          onClick={handleSend}
          className="disabled:bg-gray-1 disabled:text-gray-black gap-1"
        >
          전송
          <ChevronUpIcon aria-hidden="true" />
        </Button>
      </div>
      <input
        ref={mediaInputRef}
        type="file"
        accept={MEDIA_ACCEPT}
        multiple
        hidden
        onChange={(event) => handleFilesChange(event, 'media')}
      />
      <input
        ref={fileInputRef}
        type="file"
        multiple
        hidden
        onChange={(event) => handleFilesChange(event, 'file')}
      />
    </div>
  );
}
