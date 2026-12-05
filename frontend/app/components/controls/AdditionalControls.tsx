import { RiDeleteBinLine, RiHistoryLine, RiSaveLine } from '@remixicon/react';
import clsx from 'clsx';

import buttonStyles from '@/app/components/ControlButton.module.css';
import CopyButton from '@/app/components/CopyButton';

import s from './AdditionalControls.module.css';

interface Props {
    isCasting: boolean;
    hasSpells: boolean;
    areSpellsSame: boolean;
    canRestore: boolean;
    spellsStr: string;
    onClear: () => void;
    onSave: () => void;
    onRestore: () => void;
}

export default function AdditionalControls({
    isCasting,
    hasSpells,
    onClear,
    onSave,
    onRestore,
    canRestore,
    areSpellsSame,
    spellsStr,
}: Props) {
    const isClearDisabled = isCasting || !hasSpells;
    const isSaveDisabled = isCasting || !hasSpells || areSpellsSame;
    const isRestoreDisabled = isCasting || !canRestore;
    const isCopyDisabled = !hasSpells;

    return (
        <div className={s.additionalControls}>
            <button
                className={clsx(buttonStyles.button, buttonStyles.buttonSecondary)}
                disabled={isSaveDisabled}
                onClick={onSave}
            >
                <RiSaveLine
                    size={18}
                    aria-hidden='true'
                />
                Save
            </button>

            <button
                className={clsx(buttonStyles.button, buttonStyles.buttonSecondary)}
                disabled={isRestoreDisabled}
                onClick={onRestore}
            >
                <RiHistoryLine
                    size={18}
                    aria-hidden='true'
                />
                Restore
            </button>

            <CopyButton
                text={spellsStr}
                disabled={isCopyDisabled}
            />

            <button
                className={clsx(buttonStyles.button, buttonStyles.buttonDanger)}
                disabled={isClearDisabled}
                onClick={onClear}
            >
                <RiDeleteBinLine
                    size={18}
                    aria-hidden='true'
                />
                Clear All
            </button>
        </div>
    );
}
